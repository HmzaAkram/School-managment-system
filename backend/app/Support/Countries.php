<?php

namespace App\Support;

use InvalidArgumentException;

/**
 * Read access to the country packs in config/countries.php.
 */
class Countries
{
    /** Legacy free-text country names (schools.country) mapped to codes. */
    private const NAME_ALIASES = [
        'pakistan' => 'PK',
        'pk' => 'PK',
        'united arab emirates' => 'AE',
        'uae' => 'AE',
        'u.a.e' => 'AE',
        'u.a.e.' => 'AE',
        'ae' => 'AE',
        'emirates' => 'AE',
        'dubai' => 'AE',
        'sharjah' => 'AE',
        'abu dhabi' => 'AE',
        'singapore' => 'SG',
        'sg' => 'SG',
    ];

    /** @return array<string, array<string, mixed>> */
    public static function all(): array
    {
        return config('countries.packs', []);
    }

    /** @return list<string> */
    public static function codes(): array
    {
        return array_keys(self::all());
    }

    public static function exists(?string $code): bool
    {
        return $code !== null && array_key_exists(strtoupper($code), self::all());
    }

    public static function defaultCode(): string
    {
        $code = strtoupper((string) config('countries.default', 'PK'));

        if (! self::exists($code)) {
            throw new InvalidArgumentException("countries.default [{$code}] has no pack in config/countries.php.");
        }

        return $code;
    }

    public static function companyCurrency(): string
    {
        return (string) config('countries.company_currency', 'PKR');
    }

    /**
     * The pack for a code. Unknown or null codes fall back to the default pack,
     * so a school with a bad value still renders instead of crashing.
     *
     * @return array<string, mixed>
     */
    public static function get(?string $code): array
    {
        $code = $code !== null ? strtoupper($code) : null;

        return self::all()[self::exists($code) ? $code : self::defaultCode()];
    }

    public static function currency(?string $code): string
    {
        return (string) self::get($code)['currency'];
    }

    /**
     * Map a legacy free-text country name ("Pakistan", "UAE", ...) to a code.
     * Returns null when the name is not recognised, so callers can decide
     * whether to keep the existing value instead of guessing.
     */
    public static function codeFromName(?string $name): ?string
    {
        $key = strtolower(trim((string) $name));

        if ($key === '') {
            return null;
        }

        if (isset(self::NAME_ALIASES[$key])) {
            return self::NAME_ALIASES[$key];
        }

        foreach (self::all() as $code => $pack) {
            if (strtolower($pack['name']) === $key || strtolower($pack['short_name']) === $key) {
                return $code;
            }
        }

        return null;
    }
}
