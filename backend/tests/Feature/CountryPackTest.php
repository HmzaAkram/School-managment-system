<?php

namespace Tests\Feature;

use App\Models\School;
use App\Models\SchoolPayment;
use App\Models\User;
use App\Support\Countries;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CountryPackTest extends TestCase
{
    use RefreshDatabase;

    private function superAdmin(): User
    {
        return User::factory()->create(['role' => 'super_admin', 'status' => 'Active']);
    }

    private function school(string $code, string $country): School
    {
        return School::create(['name' => "School {$code}", 'code' => $code, 'status' => 'Active', 'country_code' => $country]);
    }

    private function pay(School $school, float $amount): void
    {
        SchoolPayment::create([
            'school_id' => $school->id, 'amount' => $amount,
            'payment_date' => now()->toDateString(), 'status' => 'Completed',
        ]);
    }

    public function test_legacy_country_name_maps_to_code_and_name_follows_code(): void
    {
        $legacy = School::create(['name' => 'Legacy', 'code' => 'L-1', 'country' => 'UAE']);
        $this->assertSame('AE', $legacy->country_code);
        $this->assertSame('United Arab Emirates', $legacy->country);
        $this->assertSame('AED', $legacy->currency);

        $default = School::create(['name' => 'No country', 'code' => 'N-1']);
        $this->assertSame(Countries::defaultCode(), $default->country_code);

        $default->update(['country_code' => 'SG']);
        $this->assertSame('Singapore', $default->fresh()->country);
    }

    public function test_super_admin_creates_school_with_country_code(): void
    {
        $this->actingAs($this->superAdmin())->postJson('/api/super-admin/schools', [
            'name' => 'Dubai Demo Academy', 'code' => 'DXB-1', 'country_code' => 'AE', 'state' => 'Dubai',
            'plan' => 'Standard', 'contract_amount' => 75000,
            'admin_name' => 'Principal', 'admin_email' => 'principal@dxb.test',
            'admin_password' => 'secret123', 'admin_password_confirmation' => 'secret123',
        ])->assertCreated()
            ->assertJsonPath('school.country_code', 'AE')
            ->assertJsonPath('school.currency', 'AED');
    }

    public function test_unknown_country_code_is_rejected(): void
    {
        $this->actingAs($this->superAdmin())->postJson('/api/super-admin/schools', [
            'name' => 'X', 'code' => 'X-1', 'country_code' => 'ZZ', 'plan' => 'Standard', 'contract_amount' => 0,
            'admin_name' => 'A', 'admin_email' => 'a@x.test',
            'admin_password' => 'secret123', 'admin_password_confirmation' => 'secret123',
        ])->assertUnprocessable()->assertJsonValidationErrors('country_code');

        $this->actingAs($this->superAdmin())->getJson('/api/super-admin/stats?country=ZZ')->assertUnprocessable();
    }

    public function test_country_cannot_change_once_money_is_recorded(): void
    {
        $admin = $this->superAdmin();
        $fresh = $this->school('F-1', 'PK');
        $this->actingAs($admin)->putJson("/api/super-admin/schools/{$fresh->id}", ['country_code' => 'AE'])
            ->assertOk()->assertJsonPath('school.currency', 'AED');

        $paid = $this->school('P-1', 'PK');
        $this->pay($paid, 50000);

        $this->actingAs($admin)->putJson("/api/super-admin/schools/{$paid->id}", ['country_code' => 'AE'])
            ->assertUnprocessable()->assertJsonValidationErrors('country_code');
        // The legacy free-text field must not be a way around the guard.
        $this->actingAs($admin)->putJson("/api/super-admin/schools/{$paid->id}", ['country' => 'UAE'])
            ->assertUnprocessable();

        $this->assertSame('PK', $paid->fresh()->country_code);
    }

    public function test_stats_are_scoped_to_one_country_in_its_currency(): void
    {
        $pk = $this->school('PK-1', 'PK');
        $ae = $this->school('AE-1', 'AE');
        $this->pay($pk, 50000);
        $this->pay($ae, 1500);

        $admin = $this->superAdmin();

        $this->actingAs($admin)->getJson('/api/super-admin/stats?country=AE')
            ->assertOk()
            ->assertJsonPath('currency', 'AED')
            ->assertJsonPath('summary.total_schools', 1)
            ->assertJsonPath('summary.total_revenue', 1500)
            // Company expenses are company-wide, so no per-country net profit.
            ->assertJsonPath('summary.net_profit', null);

        // All countries mixes PKR and AED: no single money total, but a per-country breakdown.
        $all = $this->actingAs($admin)->getJson('/api/super-admin/stats')->assertOk()
            ->assertJsonPath('currency', null)
            ->assertJsonPath('summary.total_schools', 2)
            ->assertJsonPath('summary.total_revenue', null);

        $rows = collect($all->json('by_country'))->keyBy('country');
        $this->assertEqualsWithDelta(50000, $rows['PK']['revenue'], 0.001);
        $this->assertSame('AED', $rows['AE']['currency']);
        $this->assertEqualsWithDelta(1500, $rows['AE']['revenue'], 0.001);
    }

    public function test_single_country_all_view_keeps_company_profit(): void
    {
        $this->pay($this->school('PK-1', 'PK'), 50000);

        $this->actingAs($this->superAdmin())->getJson('/api/super-admin/stats')
            ->assertOk()
            ->assertJsonPath('currency', 'PKR')
            ->assertJsonPath('summary.total_revenue', 50000)
            ->assertJsonPath('summary.net_profit', 50000);
    }

    public function test_school_list_and_payments_filter_by_country(): void
    {
        $pk = $this->school('PK-1', 'PK');
        $ae = $this->school('AE-1', 'AE');
        $this->pay($pk, 50000);
        $this->pay($ae, 1500);
        $admin = $this->superAdmin();

        $this->actingAs($admin)->getJson('/api/super-admin/schools?country=AE')
            ->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.code', 'AE-1')
            ->assertJsonPath('currency', 'AED');

        $this->actingAs($admin)->getJson('/api/super-admin/payments?country=PK')
            ->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('currency', 'PKR')
            ->assertJsonPath('totals.completed', 50000);
    }

    public function test_school_users_get_their_country_pack(): void
    {
        $school = $this->school('AE-1', 'AE');
        $teacher = User::factory()->create(['role' => 'teacher', 'school_id' => $school->id, 'status' => 'Active']);

        $this->actingAs($teacher)->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('user.market.code', 'AE')
            ->assertJsonPath('user.market.currency', 'AED')
            ->assertJsonPath('user.market.national_id.label', 'Emirates ID');

        $this->actingAs($this->superAdmin())->getJson('/api/me')->assertJsonPath('user.market', null);
    }

    public function test_countries_endpoint_lists_packs(): void
    {
        $this->actingAs($this->superAdmin())->getJson('/api/countries')
            ->assertOk()
            ->assertJsonPath('default', Countries::defaultCode())
            ->assertJsonCount(count(Countries::codes()), 'countries');
    }

    public function test_countries_endpoint_requires_login(): void
    {
        $this->getJson('/api/countries')->assertUnauthorized();
    }
}
