<?php

namespace Tests\Feature;

use App\Models\FeeInvoice;
use App\Models\FeeStructure;
use App\Models\School;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FeeGenerationTest extends TestCase
{
    use RefreshDatabase;

    public function test_classes_without_a_monthly_fee_are_skipped_not_billed_a_guess(): void
    {
        $school = School::create(['name' => 'Iqra Model School', 'code' => 'IMS', 'status' => 'Active', 'country_code' => 'PK']);
        $admin = User::factory()->create(['role' => 'school_admin', 'school_id' => $school->id, 'status' => 'Active']);

        $withFee = SchoolClass::create(['school_id' => $school->id, 'name' => 'Class 5', 'section' => 'A']);
        $noFee = SchoolClass::create(['school_id' => $school->id, 'name' => 'Class 6', 'section' => 'A']);

        FeeStructure::create([
            'school_id' => $school->id, 'class_id' => $withFee->id, 'name' => 'Class 5 Tuition',
            'amount' => 4500, 'frequency' => 'Monthly', 'due_day' => 10, 'status' => 'Active', 'is_active' => true,
        ]);

        foreach ([$withFee, $noFee] as $class) {
            Student::create([
                'school_id' => $school->id, 'class_id' => $class->id, 'first_name' => 'Ali', 'last_name' => 'Khan', 'status' => 'Active',
                'user_id' => User::factory()->create(['role' => 'student', 'school_id' => $school->id])->id,
            ]);
        }

        $this->actingAs($admin)->postJson('/api/admin/fees/invoices/generate', [
            'month' => 'December 2026', 'due_date' => '2026-12-10',
        ])->assertOk()
            ->assertJsonPath('created', 1)
            ->assertJsonPath('skipped_classes', ['Class 6 A']);

        $this->assertSame(1, FeeInvoice::count());
        $this->assertEquals(4500, (float) FeeInvoice::first()->amount);
    }
}
