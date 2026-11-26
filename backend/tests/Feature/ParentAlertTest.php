<?php

namespace Tests\Feature;

use App\Models\Attendance;
use App\Models\FeeInvoice;
use App\Models\ParentModel;
use App\Models\School;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ParentAlertTest extends TestCase
{
    use RefreshDatabase;

    private School $school;

    private User $admin;

    private SchoolClass $class;

    protected function setUp(): void
    {
        parent::setUp();

        $this->school = School::create(['name' => 'Iqra Model School', 'code' => 'IMS', 'status' => 'Active', 'country_code' => 'PK']);
        $this->admin = User::factory()->create(['role' => 'school_admin', 'school_id' => $this->school->id, 'status' => 'Active']);
        $this->class = SchoolClass::create(['school_id' => $this->school->id, 'name' => 'Class 5', 'section' => 'B']);
    }

    private function student(string $first, array $parent = [], array $attrs = [], ?School $school = null): Student
    {
        $school ??= $this->school;
        $user = User::factory()->create(['role' => 'student', 'school_id' => $school->id]);
        $student = Student::create([
            'school_id' => $school->id, 'user_id' => $user->id, 'first_name' => $first, 'last_name' => 'Khan',
            'class_id' => $school->is($this->school) ? $this->class->id : null, 'status' => 'Active',
            ...$attrs,
        ]);

        if ($parent !== []) {
            $p = ParentModel::create(['school_id' => $school->id, ...$parent]);
            $student->parents()->attach($p->id, ['relationship' => 'Father', 'is_primary' => true]);
        }

        return $student;
    }

    private function invoice(Student $student, float $amount, string $due, array $attrs = []): FeeInvoice
    {
        return FeeInvoice::create([
            'school_id' => $student->school_id, 'student_id' => $student->id, 'title' => 'Tuition',
            'amount' => $amount, 'due_date' => $due, 'status' => 'Unpaid', ...$attrs,
        ]);
    }

    public function test_defaulters_sum_overdue_balances_per_student(): void
    {
        $ali = $this->student('Ali', ['father_name' => 'Tariq Khan', 'father_phone' => '0300 1234567']);
        $this->invoice($ali, 5000, now()->subDays(40)->toDateString(), ['month' => 'September 2026']);
        // Partly paid, with a discount and a late fine: 5000 - 500 + 200 - 2000 = 2700 owed.
        $this->invoice($ali, 5000, now()->subDays(10)->toDateString(), [
            'month' => 'October 2026', 'paid_amount' => 2000, 'discount_amount' => 500, 'fine_amount' => 200, 'status' => 'Partial',
        ]);
        // Not due yet: not a defaulter for this one.
        $this->invoice($ali, 5000, now()->addDays(5)->toDateString(), ['month' => 'November 2026']);

        $sara = $this->student('Sara', ['mother_name' => 'Ayesha Khan', 'mother_phone' => '+92 321 7654321']);
        $this->invoice($sara, 3000, now()->subDays(3)->toDateString());

        // Fully paid after a discount: owes nothing.
        $paid = $this->student('Paid', ['father_phone' => '0300 0000000']);
        $this->invoice($paid, 3000, now()->subDays(20)->toDateString(), ['discount_amount' => 300, 'paid_amount' => 2700, 'status' => 'Paid']);

        // Inactive students and other schools are left out.
        $left = $this->student('Left', [], ['status' => 'Inactive']);
        $this->invoice($left, 9000, now()->subDays(20)->toDateString());
        $other = School::create(['name' => 'Other', 'code' => 'OTH', 'status' => 'Active']);
        $this->invoice($this->student('Other', [], [], $other), 9000, now()->subDays(20)->toDateString());

        $res = $this->actingAs($this->admin)->getJson('/api/admin/parent-alerts/defaulters')->assertOk();

        $res->assertJsonPath('currency', 'PKR')
            ->assertJsonPath('summary.students', 2)
            ->assertJsonPath('summary.outstanding', 10700)
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.name', 'Ali Khan')
            ->assertJsonPath('data.0.outstanding', 7700)
            ->assertJsonPath('data.0.invoices', 2)
            ->assertJsonPath('data.0.months', ['September 2026', 'October 2026'])
            ->assertJsonPath('data.0.days_overdue', 40)
            ->assertJsonPath('data.0.class', 'Class 5 · B')
            ->assertJsonPath('data.0.parent', ['name' => 'Tariq Khan', 'phone' => '0300 1234567', 'relation' => 'Father'])
            ->assertJsonPath('data.1.name', 'Sara Khan')
            ->assertJsonPath('data.1.parent.relation', 'Mother');
    }

    public function test_reminder_log_shows_as_last_reminder(): void
    {
        $ali = $this->student('Ali', ['father_phone' => '0300 1234567']);
        $this->invoice($ali, 5000, now()->subDays(5)->toDateString());

        $this->actingAs($this->admin)->postJson('/api/admin/parent-alerts/log', [
            'type' => 'fee_reminder', 'student_id' => $ali->id, 'language' => 'ur-Latn',
            'phone' => '0300 1234567', 'amount' => 5000,
        ])->assertCreated();

        $this->getJson('/api/admin/parent-alerts/defaulters')
            ->assertJsonPath('data.0.reminders_sent', 1)
            ->assertJsonPath('summary.reminded_today', 1);

        $this->assertNotNull($this->getJson('/api/admin/parent-alerts/defaulters')->json('data.0.last_reminder_at'));
    }

    public function test_log_rejects_other_schools_students_and_unknown_languages(): void
    {
        $other = School::create(['name' => 'Other', 'code' => 'OTH', 'status' => 'Active']);
        $stranger = $this->student('Stranger', [], [], $other);
        $mine = $this->student('Mine');

        $this->actingAs($this->admin)->postJson('/api/admin/parent-alerts/log', [
            'type' => 'fee_reminder', 'student_id' => $stranger->id, 'language' => 'en',
        ])->assertUnprocessable()->assertJsonValidationErrors('student_id');

        // Arabic is offered to UAE schools, not to this Pakistani one.
        $this->postJson('/api/admin/parent-alerts/log', [
            'type' => 'fee_reminder', 'student_id' => $mine->id, 'language' => 'ar',
        ])->assertUnprocessable()->assertJsonValidationErrors('language');

        $this->postJson('/api/admin/parent-alerts/log', [
            'type' => 'absence', 'student_id' => $mine->id, 'language' => 'ur',
        ])->assertUnprocessable()->assertJsonValidationErrors('about_date');
    }

    public function test_absentees_lists_absent_students_with_monthly_count(): void
    {
        $today = now()->toDateString();
        $ali = $this->student('Ali', ['father_name' => 'Tariq Khan', 'father_phone' => '0300 1234567']);
        $sara = $this->student('Sara', [], ['emergency_contact' => '0333 1112223']);
        $here = $this->student('Here');

        $mark = fn (Student $s, string $date, string $status) => Attendance::create([
            'school_id' => $this->school->id, 'student_id' => $s->id, 'class_id' => $this->class->id,
            'date' => $date, 'type' => 'Student', 'status' => $status,
        ]);

        $mark($ali, $today, 'Absent');
        $mark($sara, $today, 'Absent');
        $mark($here, $today, 'Present');
        // Absent earlier this month too (only counts if still in this month).
        if (now()->day > 1) {
            $mark($ali, now()->subDay()->toDateString(), 'Absent');
        }

        $this->actingAs($this->admin)->postJson('/api/admin/parent-alerts/log', [
            'type' => 'absence', 'student_id' => $ali->id, 'language' => 'ur', 'about_date' => $today,
        ])->assertCreated();

        $res = $this->getJson('/api/admin/parent-alerts/absentees')->assertOk();

        $res->assertJsonPath('date', $today)
            ->assertJsonPath('summary.absent', 2)
            ->assertJsonPath('summary.marked', 3)
            ->assertJsonPath('summary.classes_marked', 1)
            ->assertJsonPath('summary.notified', 1)
            ->assertJsonPath('data.0.name', 'Ali Khan')
            ->assertJsonPath('data.0.absences_this_month', now()->day > 1 ? 2 : 1)
            ->assertJsonPath('data.0.parent.phone', '0300 1234567')
            ->assertJsonPath('data.1.parent', ['name' => null, 'phone' => '0333 1112223', 'relation' => 'Emergency contact']);

        $this->assertNotNull($res->json('data.0.notified_at'));
        $this->assertNull($res->json('data.1.notified_at'));
    }

    public function test_only_school_admins_can_use_parent_alerts(): void
    {
        $teacher = User::factory()->create(['role' => 'teacher', 'school_id' => $this->school->id, 'status' => 'Active']);

        $this->actingAs($teacher)->getJson('/api/admin/parent-alerts/defaulters')->assertForbidden();
    }
}
