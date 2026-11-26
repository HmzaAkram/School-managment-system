"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "./api";
import { FALLBACK_CURRENCY, type CountryPack } from "./market";

/**
 * Which country the super admin is looking at. This only filters the super
 * admin's own views; each school's portal always follows its own country.
 * `null` means "all countries".
 */
interface SuperAdminCountryContext {
  country: string | null;
  setCountry: (code: string | null) => void;
  countries: CountryPack[];
  companyCurrency: string;
  /** Country new schools get when none is picked (backend `countries.default`). */
  defaultCountry: string;
  packFor: (code?: string | null) => CountryPack | undefined;
  /** `country=AE` for the selected country, or "" for all countries. */
  query: string;
}

const STORAGE_KEY = "sa_country";

const Ctx = createContext<SuperAdminCountryContext | null>(null);

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY) || null;
  } catch {
    return null;
  }
}

export function SuperAdminCountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<string | null>(readStored);
  const [countries, setCountries] = useState<CountryPack[]>([]);
  const [companyCurrency, setCompanyCurrency] = useState(FALLBACK_CURRENCY);
  const [defaultCountry, setDefaultCountry] = useState("PK");

  useEffect(() => {
    api
      .get("/countries")
      .then((res: any) => {
        const list: CountryPack[] = res?.countries || [];
        setCountries(list);
        if (res?.company_currency) setCompanyCurrency(res.company_currency);
        if (res?.default) setDefaultCountry(res.default);
        // Drop a remembered country that no longer exists.
        setCountryState((current) => (current && !list.some((c) => c.code === current) ? null : current));
      })
      .catch(() => {});
  }, []);

  const setCountry = useCallback((code: string | null) => {
    setCountryState(code);
    try {
      if (code) localStorage.setItem(STORAGE_KEY, code);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Remembering the choice is a convenience only.
    }
  }, []);

  const value = useMemo<SuperAdminCountryContext>(() => {
    const byCode = new Map(countries.map((c) => [c.code, c]));
    return {
      country,
      setCountry,
      countries,
      companyCurrency,
      defaultCountry,
      packFor: (code) => (code ? byCode.get(code.toUpperCase()) : undefined),
      query: country ? `country=${country}` : "",
    };
  }, [country, setCountry, countries, companyCurrency, defaultCountry]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSuperAdminCountry(): SuperAdminCountryContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSuperAdminCountry must be used inside SuperAdminCountryProvider");
  return ctx;
}

/** Append the country filter to an API path that may already have a query string. */
export function withCountry(path: string, query: string): string {
  if (!query) return path;
  return `${path}${path.includes("?") ? "&" : "?"}${query}`;
}
