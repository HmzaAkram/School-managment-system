<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Api\ApiController;
use App\Models\Attendance;
use App\Models\FeeInvoice;
use App\Models\ParentMessage;
use App\Models\School;
use App\Models\SchoolClass;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;

/**
 * "Parent alerts": who to remind about fees, and whose child is absent today,
 * with the parent's phone so staff can send a pre-written WhatsApp message.
 *
 * Built for schools where parents don't use apps or portals: the parent only
 * ever receives a normal WhatsApp message.
 */
class ParentAlertController extends ApiController
{
    /** Amount still owed on an invoice, in SQL. Matches FeeController::recordPayment. */
    private const BALANCE_SQL = '(amount - discount_amount + fine_amount - paid_amount)';

    /** Students with fees past their due date and not fully paid, largest balance first. */
    public function defaulters(Request $request)
    {
        $schoolId = $this->requireSchoolId($request);
        $request->validate([
            'class_id' => 'nullable|integer',
            'search' => 'nullable|string|max:100',
        ]);

        $today = now()->startOfDay();

        $invoices = FeeInvoice::where('school_id', $schoolId)
            ->whereDate('due_date', '<', $today->toDateString())
            ->whereRaw(self::BALANCE_SQL.' > 0.004')
            ->whereHas('student', function ($q) use ($request) {
                $q->where('status', 'Active')
                    ->when($request->filled('class_id'), fn ($s) => $s->where('class_id', $request->query('class_id')))
                    ->when($request->filled('search'), function ($s) use ($request) {
                        $term = '%'.trim((string) $request->query('search')).'%';
                        $s->where(fn ($w) => $w->where('first_name', 'like', $term)
                            ->orWhere('last_name', 'like', $term)
                            ->orWhere('roll_number', 'like', $term)
                            ->orWhere('admission_number', 'like', $term));
                    });
            })
            ->with(['student.class:id,name,section', 'student.section:id,name', 'student.parents'])
            ->orderBy('due_date')
            ->get();

        $last = $this->lastMessages($schoolId, 'fee_reminder', $invoices->pluck('student_id')->unique()->all());

        $rows = $invoices->groupBy('student_id')->map(function (Collection $items) use ($today, $last) {
            /** @var Student $student */
            $student = $items->first()->student;
            $oldest = $items->min('due_date');

            return [
                'student_id' => $student->id,
                ...$this->studentFields($student),
                'parent' => $this->parentContact($student),
                'outstanding' => round($items->sum(fn (FeeInvoice $i) => $this->balance($i)), 2),
                'invoices' => $items->count(),
                'months' => $items->pluck('month')->filter()->unique()->values()->all(),
                'oldest_due_date' => $oldest?->toDateString(),
                'days_overdue' => $oldest ? (int) $oldest->diffInDays($today) : 0,
                'last_reminder_at' => $last[$student->id]['at'] ?? null,
                'reminders_sent' => $last[$student->id]['count'] ?? 0,
            ];
        })->sortByDesc('outstanding')->values();

        return response()->json([
            'as_of' => $today->toDateString(),
            'currency' => School::find($schoolId)?->currency,
            'summary' => [
                'students' => $rows->count(),
                'outstanding' => round($rows->sum('outstanding'), 2),
                'invoices' => $invoices->count(),
                'without_phone' => $rows->whereNull('parent.phone')->count(),
                'reminded_today' => $rows->filter(fn ($r) => $r['last_reminder_at'] !== null
                    && Carbon::parse($r['last_reminder_at'])->isToday())->count(),
            ],
            'data' => $rows->all(),
        ]);
    }

    /** Students marked Absent on a date (default today), with their parent's phone. */
    public function absentees(Request $request)
    {
        $schoolId = $this->requireSchoolId($request);
        $data = $request->validate([
            'date' => 'nullable|date',
            'class_id' => 'nullable|integer',
        ]);

        $date = Carbon::parse($data['date'] ?? now())->toDateString();

        $marked = Attendance::where('school_id', $schoolId)
            ->where('type', 'Student')
            ->whereDate('date', $date)
            ->when($request->filled('class_id'), fn ($q) => $q->where('class_id', $request->query('class_id')));

        $absent = (clone $marked)
            ->where('status', 'Absent')
            ->whereHas('student', fn ($q) => $q->where('status', 'Active'))
            ->with(['student.class:id,name,section', 'student.section:id,name', 'student.parents'])
            ->get();

        $studentIds = $absent->pluck('student_id')->unique()->all();

        // How often each child has been absent this month: a pattern is worth a call.
        $monthCounts = Attendance::where('school_id', $schoolId)
            ->where('type', 'Student')
            ->where('status', 'Absent')
            ->whereIn('student_id', $studentIds)
            ->whereDate('date', '>=', Carbon::parse($date)->startOfMonth()->toDateString())
            ->whereDate('date', '<=', $date)
            ->selectRaw('student_id, COUNT(*) as total')
            ->groupBy('student_id')
            ->pluck('total', 'student_id');

        $notified = ParentMessage::where('school_id', $schoolId)
            ->where('type', 'absence')
            ->whereDate('about_date', $date)
            ->whereIn('student_id', $studentIds)
            ->selectRaw('student_id, MAX(created_at) as at')
            ->groupBy('student_id')
            ->pluck('at', 'student_id');

        $rows = $absent->map(fn (Attendance $a) => [
            'student_id' => $a->student_id,
            ...$this->studentFields($a->student),
            'parent' => $this->parentContact($a->student),
            'remarks' => $a->remarks,
            'absences_this_month' => (int) ($monthCounts[$a->student_id] ?? 1),
            'notified_at' => isset($notified[$a->student_id])
                ? Carbon::parse($notified[$a->student_id])->toIso8601String()
                : null,
        ])->sortBy([['class', 'asc'], ['name', 'asc']])->values();

        $classesTotal = SchoolClass::where('school_id', $schoolId)->where('status', 'Active')->count();

        return response()->json([
            'date' => $date,
            'summary' => [
                'absent' => $rows->count(),
                'marked' => (clone $marked)->count(),
                'classes_marked' => (clone $marked)->distinct()->count('class_id'),
                'classes_total' => $classesTotal,
                'notified' => $rows->whereNotNull('notified_at')->count(),
                'without_phone' => $rows->whereNull('parent.phone')->count(),
            ],
            'data' => $rows->all(),
        ]);
    }

    /** Record that staff opened (or copied) a reminder for a parent. */
    public function record(Request $request)
    {
        $schoolId = $this->requireSchoolId($request);
        $school = School::findOrFail($schoolId);

        $data = $request->validate([
            'type' => ['required', Rule::in(ParentMessage::TYPES)],
            'student_id' => [
                'required', 'integer',
                Rule::exists('student_profiles', 'id')->where('school_id', $schoolId),
            ],
            'channel' => ['nullable', Rule::in(ParentMessage::CHANNELS)],
            'language' => ['required', Rule::in($school->countryPack()['message_languages'] ?? ['en'])],
            'phone' => 'nullable|string|max:30',
            'amount' => 'nullable|numeric|min:0',
            'about_date' => 'nullable|date|required_if:type,absence',
        ]);

        $message = ParentMessage::create([
            'school_id' => $schoolId,
            'student_id' => $data['student_id'],
            'sent_by' => $request->user()?->id,
            'type' => $data['type'],
            'channel' => $data['channel'] ?? 'whatsapp',
            'language' => $data['language'],
            'phone' => $data['phone'] ?? null,
            'amount' => $data['type'] === 'fee_reminder' ? ($data['amount'] ?? null) : null,
            'about_date' => $data['about_date'] ?? null,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => $message,
        ], 201);
    }

    // ─────────────────────────── Helpers ───────────────────────────

    private function balance(FeeInvoice $invoice): float
    {
        return max(0, (float) $invoice->amount - (float) $invoice->discount_amount
            + (float) $invoice->fine_amount - (float) $invoice->paid_amount);
    }

    private function studentFields(Student $student): array
    {
        $className = $student->class?->name;
        $section = $student->section?->name ?? $student->class?->section;

        return [
            'name' => $student->full_name,
            'first_name' => $student->first_name,
            'roll_number' => $student->roll_number,
            'admission_number' => $student->admission_number,
            'class' => $className ? trim($className.($section ? ' · '.preg_replace('/^Section\s+/i', '', $section) : '')) : null,
        ];
    }

    /**
     * Who to message about a student: the primary parent's first available
     * number (father, mother, guardian, alternate), else the student's
     * emergency contact. Name and relation always describe that number.
     *
     * @return array{name: ?string, phone: ?string, relation: ?string}
     */
    private function parentContact(Student $student): array
    {
        $parents = $student->parents->sortByDesc(fn ($p) => (int) $p->pivot->is_primary);

        foreach ($parents as $parent) {
            foreach ([
                ['father_phone', 'father_name', 'Father'],
                ['mother_phone', 'mother_name', 'Mother'],
                ['guardian_phone', 'guardian_name', null],
                ['alternate_phone', 'father_name', 'Family'],
            ] as [$phoneCol, $nameCol, $relation]) {
                if (filled($parent->{$phoneCol})) {
                    return [
                        'name' => $parent->{$nameCol} ?: null,
                        'phone' => $parent->{$phoneCol},
                        'relation' => $relation ?? ($parent->guardian_relation ?: 'Guardian'),
                    ];
                }
            }
        }

        if (filled($student->emergency_contact)) {
            return ['name' => null, 'phone' => $student->emergency_contact, 'relation' => 'Emergency contact'];
        }

        return ['name' => $parents->first()?->name, 'phone' => null, 'relation' => null];
    }

    /** @return array<int, array{at: string, count: int}> keyed by student id */
    private function lastMessages(int $schoolId, string $type, array $studentIds): array
    {
        if ($studentIds === []) {
            return [];
        }

        return ParentMessage::where('school_id', $schoolId)
            ->where('type', $type)
            ->whereIn('student_id', $studentIds)
            ->selectRaw('student_id, MAX(created_at) as at, COUNT(*) as total')
            ->groupBy('student_id')
            ->get()
            ->mapWithKeys(fn ($r) => [(int) $r->student_id => [
                'at' => Carbon::parse($r->at)->toIso8601String(),
                'count' => (int) $r->total,
            ]])
            ->all();
    }
}
