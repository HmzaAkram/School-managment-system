<?php

namespace App\Http\Controllers\Api\SuperAdmin;

use App\Http\Controllers\Api\ApiController;
use App\Models\Expense;
use App\Models\LedgerEntry;
use App\Models\School;
use App\Models\SchoolContract;
use App\Models\SchoolPayment;
use App\Models\Student;
use App\Models\SupportTicket;
use App\Models\Teacher;
use App\Models\User;
use App\Support\Countries;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SuperAdminDashboardController extends ApiController
{
    /** Number of months of trend history to report. */
    private const TREND_MONTHS = 12;

    /**
     * Platform KPIs, optionally for one country (`?country=AE`).
     *
     * Stored amounts carry no currency of their own (a school's country decides
     * it), so money is only summed when every school in view shares a currency.
     * Otherwise money fields are null and `by_country` gives per-currency totals.
     * Company expenses are company-wide and kept in the company currency, so
     * expenses and net profit are only reported in the all-countries view.
     */
    public function stats(Request $request)
    {
        $now = now();
        $country = $this->countryFilter($request);
        $currency = $this->singleCurrency($country);
        $companyCurrency = Countries::companyCurrency();
        $showMoney = $currency !== null;
        $showCompanyPnl = $country === null && $currency === $companyCurrency;

        // School ids in view, as a sub-query; null means every school.
        $schoolIds = $country ? School::inCountry($country)->select('id') : null;
        $scoped = fn ($query) => $schoolIds ? $query->whereIn('school_id', $schoolIds) : $query;

        $totalSchools = School::inCountry($country)->count();
        $activeSchools = School::inCountry($country)->where('status', 'Active')->count();
        $totalStudents = $scoped(Student::query())->count();
        $totalTeachers = $scoped(Teacher::query())->count();
        $totalUsers = $scoped(User::query())->count();

        $totalRevenue = (float) $scoped(SchoolPayment::where('status', 'Completed'))->sum('amount');
        $totalExpenses = (float) Expense::whereNull('school_id')->sum('amount');
        $netProfit = $totalRevenue - $totalExpenses;

        $contracts = fn () => $scoped(SchoolContract::query());

        $pendingContracts = $contracts()->whereIn('status', ['Pending', 'Pending Renewal'])->count();
        $activeContracts = $contracts()->where('status', 'Active')->count();
        $expiringContracts = $contracts()->whereIn('status', ['Active', 'Pending Renewal'])
            ->whereNotNull('end_date')
            ->whereDate('end_date', '>=', $now->toDateString())
            ->whereDate('end_date', '<=', $now->copy()->addDays(60)->toDateString())
            ->count();

        // ARR: forward-looking value of all active contracts / per-student billing.
        $activeContractRows = $contracts()->where('status', 'Active')->get();
        $arr = (float) $activeContractRows->sum(function (SchoolContract $c) {
            if ((float) $c->total_contract_value > 0) {
                return (float) $c->total_contract_value;
            }

            if ((float) $c->total_amount > 0 && (int) $c->contract_duration_months > 0) {
                return (float) $c->total_amount / ((int) $c->contract_duration_months / 12);
            }

            return 0;
        });

        $contractValueTotal = (float) $contracts()->sum('total_contract_value');
        $totalPaid = (float) $contracts()->sum('total_paid_amount');
        $totalPending = (float) $contracts()->sum('total_pending_amount');

        $openTickets = $scoped(SupportTicket::query())->whereIn('status', ['Open', 'In Progress'])->count();

        // Recent schools
        $recentSchools = School::inCountry($country)->withCount(['users', 'students', 'teachers'])->latest()->take(5)->get();

        // Recent payments
        $recentPayments = $scoped(SchoolPayment::with('school'))->latest('payment_date')->take(5)->get();

        $monthlyRevenue = $showMoney
            ? $this->monthlySeries($scoped(DB::table('school_payments')->where('status', 'Completed')), 'payment_date', 'amount')
            : [];
        $monthlyExpenses = $showCompanyPnl
            ? $this->monthlySeries(DB::table('expenses')->whereNull('school_id'), 'expense_date', 'amount')
            : [];

        $money = fn (float $value) => $showMoney ? $value : null;

        return response()->json([
            'country' => $country,
            'currency' => $currency,
            'company_currency' => $companyCurrency,
            'summary' => [
                'total_schools' => $totalSchools,
                'active_schools' => $activeSchools,
                'inactive_schools' => $totalSchools - $activeSchools,
                'total_students' => $totalStudents,
                'total_teachers' => $totalTeachers,
                'total_users' => $totalUsers,
                'total_revenue' => $money($totalRevenue),
                'total_expenses' => $showCompanyPnl ? $totalExpenses : null,
                'net_profit' => $showCompanyPnl ? $netProfit : null,
                'profit_margin' => $showCompanyPnl && $totalRevenue > 0 ? round($netProfit / $totalRevenue * 100, 2) : null,
                'pending_contracts' => $pendingContracts,
                'active_contracts' => $activeContracts,
                'expiring_contracts' => $expiringContracts,
                'open_tickets' => $openTickets,
                'total_contract_value' => $money($contractValueTotal),
                'total_paid_amount' => $money($totalPaid),
                'total_pending_amount' => $money($totalPending),
                'arr' => $money(round($arr, 2)),
                'saas_share' => $money((float) $scoped(LedgerEntry::where('type', 'Credit'))->where('category', 'like', '%SaaS%')->sum('credit')),
            ],
            'by_country' => $this->byCountry(),
            'recent_schools' => $recentSchools,
            'recent_payments' => $recentPayments,
            'monthly_revenue' => $monthlyRevenue,
            'monthly_expenses' => $monthlyExpenses,
        ]);
    }

    /**
     * One row per country that has schools, each in its own currency, so the
     * all-countries view can show money without adding AED to PKR.
     *
     * @return list<array<string, mixed>>
     */
    private function byCountry(): array
    {
        $schools = School::query()
            ->selectRaw('country_code, COUNT(*) as schools')
            ->groupBy('country_code')
            ->pluck('schools', 'country_code');

        $perSchoolCountry = fn ($query, string $table) => $query
            ->join('schools', 'schools.id', '=', "{$table}.school_id")
            ->whereNull('schools.deleted_at')
            ->groupBy('schools.country_code');

        $studentsTable = (new Student)->getTable();
        $students = $perSchoolCountry(Student::query(), $studentsTable)
            ->selectRaw('schools.country_code as code, COUNT(*) as total')
            ->pluck('total', 'code');

        $revenue = $perSchoolCountry(DB::table('school_payments')->where('school_payments.status', 'Completed'), 'school_payments')
            ->selectRaw('schools.country_code as code, SUM(school_payments.amount) as total')
            ->pluck('total', 'code');

        $pending = $perSchoolCountry(DB::table('school_contracts'), 'school_contracts')
            ->selectRaw('schools.country_code as code, SUM(school_contracts.total_pending_amount) as total')
            ->pluck('total', 'code');

        return $schools->map(function ($count, $code) use ($students, $revenue, $pending) {
            $pack = Countries::get($code);

            return [
                'country' => $code,
                'name' => $pack['short_name'],
                'flag' => $pack['flag'],
                'currency' => $pack['currency'],
                'schools' => (int) $count,
                'students' => (int) ($students[$code] ?? 0),
                'revenue' => round((float) ($revenue[$code] ?? 0), 2),
                'pending' => round((float) ($pending[$code] ?? 0), 2),
            ];
        })->sortByDesc('schools')->values()->all();
    }

    /**
     * Build a contiguous, ascending 12-month series for a money column.
     * Missing months are emitted as zero so charts never show phantom gaps.
     *
     * @return array<int,array{month:string,total:float}>
     */
    private function monthlySeries(QueryBuilder $query, string $dateColumn, string $amountColumn): array
    {
        $driver = DB::connection()->getDriverName();
        $expr = $driver === 'sqlite'
            ? "strftime('%Y-%m', {$dateColumn})"
            : "DATE_FORMAT({$dateColumn}, '%Y-%m')";

        $rows = $query
            ->selectRaw("{$expr} as month, SUM({$amountColumn}) as total")
            ->whereNotNull($dateColumn)
            ->groupBy('month')
            ->pluck('total', 'month');

        $series = [];
        $cursor = now()->startOfMonth()->subMonths(self::TREND_MONTHS - 1);

        for ($i = 0; $i < self::TREND_MONTHS; $i++) {
            $key = $cursor->format('Y-m');
            $series[] = [
                'month' => $key,
                'total' => round((float) ($rows[$key] ?? 0), 2),
            ];
            $cursor->addMonth();
        }

        return $series;
    }
}