"use client";

import { Globe2 } from "lucide-react";
import { useSuperAdminCountry } from "@/lib/super-admin-country";

/** Super admin top-bar dropdown: which country's schools and money to show. */
export default function CountrySwitcher() {
  const { country, setCountry, countries } = useSuperAdminCountry();

  return (
    <label className="flex items-center gap-2 bg-[#FAF8F5] border border-[#EBE8E2] rounded-xl pl-3 pr-2 py-1.5 text-xs font-semibold text-[#23201B]">
      <Globe2 size={15} className="text-[#C4993C] flex-shrink-0" aria-hidden />
      <span className="sr-only">Country</span>
      <select
        value={country ?? ""}
        onChange={(e) => setCountry(e.target.value || null)}
        className="bg-transparent outline-none cursor-pointer pr-1 max-w-[11rem]"
      >
        <option value="">All countries</option>
        {countries.map((c) => (
          <option key={c.code} value={c.code}>
            {c.flag} {c.short_name}
            {c.ready ? "" : " (draft)"}
          </option>
        ))}
      </select>
    </label>
  );
}
