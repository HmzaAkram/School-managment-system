import { useState } from "react";
import { getStoredUser } from "./api";

/**
 * A country pack, as served by the backend (backend/config/countries.php).
 * The backend is the single source of truth; this file only types and reads it.
 */
export interface CountryPack {
  code: string;
  name: string;
  short_name: string;
  flag: string;
  ready: boolean;
  currency: string;
  locale: string;
  timezone: string;
  phone: { code: string; placeholder: string };
  national_id: { label: string; placeholder: string; pattern: string };
  tax: { name: string; default_rate: number; per_fee_type: boolean; registration_label: string };
  languages: string[];
  rtl_languages: string[];
  /** Languages offered for WhatsApp/SMS messages to parents ("ur-Latn" = Roman Urdu). */
  message_languages?: string[];
  school_week: { days: string[]; half_days: string[] };
  region_label: string | null;
  regions: { code: string; name: string; regulator: string | null; school_week?: { days: string[]; half_days: string[] } }[];
  mandatory_subjects: string[];
}

/**
 * Used only when nothing better is known (e.g. a user cached before country
 * packs existed). Every school created before packs existed is in Pakistan.
 */
export const FALLBACK_CURRENCY = "PKR";

/**
 * Format an amount in a currency: "AED 1,500", "PKR 4,800,000", "AED 99.50".
 * Whole numbers show no decimals, matching how amounts were shown before.
 * `compact` gives "PKR 4.80M" / "AED 12.5k" for KPI cards.
 */
export function formatMoney(
  value: unknown,
  currency?: string | null,
  opts: { compact?: boolean } = {},
): string {
  const cur = (currency || FALLBACK_CURRENCY).toUpperCase();
  const n = Number(value);
  const amount = Number.isFinite(n) ? n : 0;

  if (opts.compact) {
    const abs = Math.abs(amount);
    // Number(...) drops trailing zeros: 4.80 -> 4.8, 350.0 -> 350.
    if (abs >= 1_000_000) return `${cur} ${Number((amount / 1_000_000).toFixed(2))}M`;
    if (abs >= 1_000) return `${cur} ${Number((amount / 1_000).toFixed(1))}k`;
  }

  const decimals = Number.isInteger(amount) ? 0 : 2;
  return `${cur} ${amount.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

/** The country pack of the logged-in school user, or null (super admin / old cache). */
export function getUserMarket(): CountryPack | null {
  return getStoredUser()?.market ?? null;
}

function readSchoolCurrency(): string {
  const user = getStoredUser();
  return user?.market?.currency || user?.school?.currency || FALLBACK_CURRENCY;
}

/**
 * Currency of the logged-in user's school. Dashboard pages only render on the
 * client after the layout has checked the login, so reading storage is safe.
 */
export function useSchoolCurrency(): string {
  const [currency] = useState(readSchoolCurrency);
  return currency;
}

/** The logged-in user's country pack (null for super admins). */
export function useMarket(): CountryPack | null {
  const [market] = useState(getUserMarket);
  return market;
}

/**
 * A WhatsApp click-to-chat link for a phone number in any common format
 * ("+971 50 123 4567", "0300-1234567" with a country code fallback).
 * Returns null when there is no usable number, so callers can hide the button.
 */
export function whatsappLink(phone: unknown, text?: string, defaultDialCode?: string): string | null {
  let digits = String(phone ?? "").replace(/[^\d+]/g, "");
  if (!digits) return null;

  if (digits.startsWith("+")) {
    digits = digits.slice(1);
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && defaultDialCode) {
    // Local format: swap the trunk 0 for the country's dial code.
    digits = defaultDialCode.replace(/\D/g, "") + digits.slice(1);
  }

  digits = digits.replace(/\D/g, "");
  if (digits.length < 8) return null;

  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
