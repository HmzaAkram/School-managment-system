<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Give every school a fixed ISO country code that selects its country pack
 * (config/countries.php). The old free-text `country` column is kept and is
 * now derived from the code, so existing readers keep working.
 */
return new class extends Migration
{
    /** Frozen copy of the name mapping so this migration never changes meaning. */
    private const NAME_TO_CODE = [
        'pakistan' => 'PK',
        'united arab emirates' => 'AE',
        'uae' => 'AE',
        'u.a.e' => 'AE',
        'u.a.e.' => 'AE',
        'emirates' => 'AE',
        'dubai' => 'AE',
        'sharjah' => 'AE',
        'abu dhabi' => 'AE',
        'singapore' => 'SG',
    ];

    public function up(): void
    {
        Schema::table('schools', function (Blueprint $table) {
            $table->char('country_code', 2)->default('PK')->after('country');
            $table->index('country_code');
        });

        DB::table('schools')->select(['id', 'country'])->orderBy('id')->chunkById(200, function ($schools) {
            foreach ($schools as $school) {
                $code = self::NAME_TO_CODE[strtolower(trim((string) $school->country))] ?? null;

                if ($code !== null && $code !== 'PK') {
                    DB::table('schools')->where('id', $school->id)->update(['country_code' => $code]);
                }
            }
        });
    }

    public function down(): void
    {
        Schema::table('schools', function (Blueprint $table) {
            $table->dropIndex(['country_code']);
            $table->dropColumn('country_code');
        });
    }
};
