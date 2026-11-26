<?php

namespace App\Http\Controllers\Api;

use App\Support\Countries;
use Illuminate\Http\JsonResponse;

class CountryController extends ApiController
{
    /** All country packs, for the super admin country switcher and school forms. */
    public function index(): JsonResponse
    {
        return response()->json([
            'default' => Countries::defaultCode(),
            'company_currency' => Countries::companyCurrency(),
            'countries' => array_values(Countries::all()),
        ]);
    }
}
