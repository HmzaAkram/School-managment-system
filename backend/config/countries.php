<?php

/*
|--------------------------------------------------------------------------
| Country packs
|--------------------------------------------------------------------------
|
| Everything that differs between the countries Skoolms sells into lives
| here: currency, national ID format, tax, regions/regulators, school week,
| languages and mandatory subjects. Every school stores a `country_code`
| (ISO 3166-1 alpha-2) and its whole portal follows that pack.
|
| This file is the single source of truth: the frontend receives these
| packs from the API (`/api/countries` and the `market` key on `/api/me`)
| instead of keeping its own copy.
|
| `ready` = the pack is complete enough to sell with. Packs that are not
| ready still work, but the super admin UI labels them as drafts.
|
| Amounts in the database carry no currency of their own: a school's
| `country_code` decides what currency every stored amount is in. That is
| why a school's country cannot change once it has financial records.
|
*/

return [

    // Country used when a school is created without one, and for legacy rows.
    'default' => env('DEFAULT_COUNTRY', 'PK'),

    // Currency the Skoolms company keeps its own books in (platform expenses).
    'company_currency' => env('COMPANY_CURRENCY', 'PKR'),

    'packs' => [

        'AE' => [
            'code' => 'AE',
            'name' => 'United Arab Emirates',
            'short_name' => 'UAE',
            'flag' => '🇦🇪',
            'ready' => true,
            'currency' => 'AED',
            'locale' => 'en-AE',
            'timezone' => 'Asia/Dubai',
            'phone' => ['code' => '+971', 'placeholder' => '+971 50 123 4567'],
            'national_id' => [
                'label' => 'Emirates ID',
                'placeholder' => '784-1234-1234567-1',
                'pattern' => '^784-?\d{4}-?\d{7}-?\d$',
            ],
            'tax' => [
                'name' => 'VAT',
                'default_rate' => 5,
                // UAE schools zero-rate some fee types and charge 5% on others.
                // The school's accountant sets the rate per fee type.
                'per_fee_type' => true,
                'registration_label' => 'TRN',
            ],
            'languages' => ['en', 'ar'],
            'rtl_languages' => ['ar'],
            // Languages offered for WhatsApp/SMS messages to parents.
            'message_languages' => ['en', 'ar'],
            'school_week' => ['days' => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 'half_days' => ['Fri']],
            'region_label' => 'Emirate',
            'regions' => [
                ['code' => 'DXB', 'name' => 'Dubai', 'regulator' => 'KHDA'],
                ['code' => 'SHJ', 'name' => 'Sharjah', 'regulator' => 'SPEA',
                    'school_week' => ['days' => ['Mon', 'Tue', 'Wed', 'Thu'], 'half_days' => []]],
                ['code' => 'AUH', 'name' => 'Abu Dhabi', 'regulator' => 'ADEK'],
                ['code' => 'AJM', 'name' => 'Ajman', 'regulator' => 'MoE'],
                ['code' => 'RAK', 'name' => 'Ras Al Khaimah', 'regulator' => 'MoE'],
                ['code' => 'UAQ', 'name' => 'Umm Al Quwain', 'regulator' => 'MoE'],
                ['code' => 'FUJ', 'name' => 'Fujairah', 'regulator' => 'MoE'],
            ],
            'mandatory_subjects' => [
                'Arabic A', 'Arabic B', 'Islamic Studies A', 'Islamic Studies B',
                'UAE Social Studies', 'Moral Education',
            ],
        ],

        'PK' => [
            'code' => 'PK',
            'name' => 'Pakistan',
            'short_name' => 'Pakistan',
            'flag' => '🇵🇰',
            'ready' => true,
            'currency' => 'PKR',
            'locale' => 'en-PK',
            'timezone' => 'Asia/Karachi',
            'phone' => ['code' => '+92', 'placeholder' => '+92 300 1234567'],
            'national_id' => [
                'label' => 'CNIC / B-Form',
                'placeholder' => '12345-1234567-1',
                'pattern' => '^\d{5}-?\d{7}-?\d$',
            ],
            'tax' => [
                'name' => 'Tax',
                'default_rate' => 0,
                'per_fee_type' => true,
                'registration_label' => 'NTN',
            ],
            'languages' => ['en', 'ur'],
            'rtl_languages' => ['ur'],
            // ur-Latn = Roman Urdu, how many parents actually type on WhatsApp.
            'message_languages' => ['en', 'ur', 'ur-Latn'],
            'school_week' => ['days' => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 'half_days' => []],
            'region_label' => 'Province',
            'regions' => [
                ['code' => 'PB', 'name' => 'Punjab', 'regulator' => null],
                ['code' => 'SD', 'name' => 'Sindh', 'regulator' => null],
                ['code' => 'KP', 'name' => 'Khyber Pakhtunkhwa', 'regulator' => null],
                ['code' => 'BA', 'name' => 'Balochistan', 'regulator' => null],
                ['code' => 'IS', 'name' => 'Islamabad Capital Territory', 'regulator' => null],
                ['code' => 'GB', 'name' => 'Gilgit-Baltistan', 'regulator' => null],
                ['code' => 'JK', 'name' => 'Azad Jammu & Kashmir', 'regulator' => null],
            ],
            'mandatory_subjects' => ['Urdu', 'Islamiat / Ethics', 'Pakistan Studies'],
        ],

        'SG' => [
            'code' => 'SG',
            'name' => 'Singapore',
            'short_name' => 'Singapore',
            'flag' => '🇸🇬',
            // Draft: no market research or local contact yet. Keep it off the
            // public site until the pack is filled in.
            'ready' => false,
            'currency' => 'SGD',
            'locale' => 'en-SG',
            'timezone' => 'Asia/Singapore',
            'phone' => ['code' => '+65', 'placeholder' => '+65 8123 4567'],
            'national_id' => [
                'label' => 'NRIC / FIN',
                'placeholder' => 'S1234567A',
                'pattern' => '^[STFGM]\d{7}[A-Z]$',
            ],
            'tax' => [
                'name' => 'GST',
                'default_rate' => 9,
                'per_fee_type' => true,
                'registration_label' => 'GST Reg. No.',
            ],
            'languages' => ['en'],
            'rtl_languages' => [],
            'message_languages' => ['en'],
            'school_week' => ['days' => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 'half_days' => []],
            'region_label' => null,
            'regions' => [],
            'mandatory_subjects' => [],
        ],

    ],
];
