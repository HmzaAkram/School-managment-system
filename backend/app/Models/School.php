<?php

namespace App\Models;

use App\Support\Countries;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class School extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name', 'code', 'domain', 'logo', 'address', 'city', 'state', 'country', 'country_code',
        'phone', 'email', 'principal_name', 'status', 'subscription_status', 'plan',
        'contract_amount', 'contract_start', 'contract_end', 'contract_type', 'paid_amount', 'pending_amount',
        'website', 'tagline', 'subdomain', 'custom_domain', 'ssl_active',
    ];

    protected $casts = [
        'contract_amount' => 'decimal:2',
        'paid_amount' => 'decimal:2',
        'pending_amount' => 'decimal:2',
        'contract_start' => 'date',
        'contract_end' => 'date',
        'ssl_active' => 'boolean',
    ];

    /** Every serialized school says which currency its amounts are in. */
    protected $appends = ['currency'];

    protected static function booted(): void
    {
        // country_code is the source of truth; the legacy `country` name follows it.
        // Old clients that only send `country` still work when the name is recognised.
        static::saving(function (School $school) {
            if (! $school->exists && ! $school->isDirty('country_code') && $school->country) {
                $school->country_code = Countries::codeFromName($school->country) ?? Countries::defaultCode();
            } elseif ($school->exists && ! $school->isDirty('country_code') && $school->isDirty('country')) {
                $school->country_code = Countries::codeFromName($school->country) ?? $school->getOriginal('country_code');
            }

            $school->country_code = strtoupper((string) ($school->country_code ?: Countries::defaultCode()));
            $school->country = Countries::get($school->country_code)['name'];
        });
    }

    public function getCurrencyAttribute(): string
    {
        return Countries::currency($this->country_code);
    }

    /** @return array<string, mixed> */
    public function countryPack(): array
    {
        return Countries::get($this->country_code);
    }

    /** Limit to one country; a null code means "all countries". */
    public function scopeInCountry(Builder $query, ?string $code): Builder
    {
        return $code ? $query->where('country_code', strtoupper($code)) : $query;
    }

    /**
     * Stored amounts carry no currency of their own; the school's country decides
     * it. Once money has been recorded, changing the country would silently turn
     * e.g. PKR 50,000 into AED 50,000.
     */
    public function hasFinancialRecords(): bool
    {
        return $this->feeInvoices()->exists()
            || $this->feePayments()->exists()
            || $this->payments()->exists()
            || $this->expenses()->exists();
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function contracts()
    {
        return $this->hasMany(SchoolContract::class);
    }

    public function activeContract()
    {
        return $this->hasOne(SchoolContract::class)->where('status', 'Active');
    }

    public function academicYears()
    {
        return $this->hasMany(AcademicYear::class);
    }

    public function classes()
    {
        return $this->hasMany(SchoolClass::class);
    }

    public function sections()
    {
        return $this->hasMany(Section::class);
    }

    public function students()
    {
        return $this->hasMany(Student::class);
    }

    public function teachers()
    {
        return $this->hasMany(Teacher::class);
    }

    public function payments()
    {
        return $this->hasMany(SchoolPayment::class);
    }

    public function ledgerEntries()
    {
        return $this->hasMany(LedgerEntry::class);
    }

    public function expenses()
    {
        return $this->hasMany(Expense::class);
    }

    public function settings()
    {
        return $this->hasMany(Setting::class);
    }

    public function announcements()
    {
        return $this->hasMany(Announcement::class);
    }

    public function supportTickets()
    {
        return $this->hasMany(SupportTicket::class);
    }

    public function feeInvoices()
    {
        return $this->hasMany(FeeInvoice::class);
    }

    public function feePayments()
    {
        return $this->hasMany(FeePayment::class);
    }

    /**
     * The school administrator(s) belonging to this school.
     */
    public function admins()
    {
        return $this->hasMany(User::class)->where('role', 'school_admin');
    }

    public function subjects()
    {
        return $this->hasMany(Subject::class);
    }

    public function exams()
    {
        return $this->hasMany(Exam::class);
    }

    public function timetables()
    {
        return $this->hasMany(Timetable::class);
    }

    public function diaries()
    {
        return $this->hasMany(Diary::class);
    }

    public function events()
    {
        return $this->hasMany(Event::class);
    }

    public function leaves()
    {
        return $this->hasMany(StudentLeave::class);
    }

    public function feeStructures()
    {
        return $this->hasMany(FeeStructure::class);
    }

    public function currentAcademicYear()
    {
        return $this->academicYears()->where('is_current', true)->first()
            ?: $this->academicYears()->orderByDesc('start_date')->first();
    }
}
