<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** A reminder staff opened for a parent (see the parent_messages migration). */
class ParentMessage extends Model
{
    public const TYPES = ['fee_reminder', 'absence'];

    public const CHANNELS = ['whatsapp', 'copy'];

    protected $fillable = [
        'school_id', 'student_id', 'sent_by', 'type', 'channel',
        'language', 'phone', 'amount', 'about_date',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'about_date' => 'date',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class);
    }

    public function sender()
    {
        return $this->belongsTo(User::class, 'sent_by');
    }
}
