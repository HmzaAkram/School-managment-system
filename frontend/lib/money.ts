/**
 * Money formatting with no React or browser dependencies, so server components
 * (the public site) can use it too. lib/market.ts re-exports these, so existing
 * imports from "@/lib/market" keep working unchanged.
 */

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
