<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * A log of reminders staff sent to parents (fee reminders, absence alerts).
 *
 * The app does not send messages itself yet: staff open a pre-written WhatsApp
 * message and press send on their own phone. A row here means "staff opened
 * this message for this parent", which is what the UI shows as "Last reminder".
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('parent_messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('school_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('student_profiles')->cascadeOnDelete();
            $table->foreignId('sent_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('type', 30);                       // fee_reminder | absence
            $table->string('channel', 20)->default('whatsapp'); // whatsapp | copy
            $table->string('language', 10);
            $table->string('phone', 30)->nullable();
            $table->decimal('amount', 12, 2)->nullable();      // balance at the time (fee reminders)
            $table->date('about_date')->nullable();            // attendance date (absence alerts)
            $table->timestamps();

            $table->index(['school_id', 'type', 'student_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('parent_messages');
    }
};
