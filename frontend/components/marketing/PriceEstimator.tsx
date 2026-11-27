"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { PRICING } from "@/lib/site";

/**
 * Shows how cost depends on the number of students. With no published prices
 * (PRICING values are null) it explains the formula without inventing numbers;
 * once prices are set in lib/site.ts it shows real totals.
 */
export default function PriceEstimator() {
  const [students, setStudents] = useState(300);
  const id = useId();
  const { setupFee, perStudentMonthly, currency } = PRICING;
  const hasPrices = setupFee !== null && perStudentMonthly !== null;
  const fmt = (n: number) => `${currency} ${Math.round(n).toLocaleString("en-PK")}`;

  // Bar widths show the shape of the cost (setup once, monthly growing with students)
  // without implying any particular price.
  const monthlyShare = Math.min(100, Math.round((students / 2000) * 100));

  return (
    <div className="rounded-3xl bg-white border border-[#EBE5D9] p-7 md:p-9 shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
      <label htmlFor={`${id}-students`} className="block font-sora font-semibold text-lg text-[#23201B]">
        Number of students: <output htmlFor={`${id}-students`} className="text-[#7A5A17]">{students.toLocaleString("en-PK")}</output>
      </label>
      <input
        id={`${id}-students`}
        type="range"
        min={50}
        max={2000}
        step={25}
        value={students}
        onChange={(e) => setStudents(Number(e.target.value))}
        className="mt-4 w-full accent-[#A37C27] h-2"
      />
      <div className="flex justify-between text-xs text-[#5C564D] mt-1" aria-hidden="true">
        <span>50</span>
        <span>2,000+</span>
      </div>

      <dl className="mt-8 grid gap-4">
        <div className="rounded-2xl bg-[#FAF8F5] p-5">
          <dt className="text-sm font-semibold text-[#5C564D]">One-time setup fee</dt>
          <dd className="mt-1 font-sora font-bold text-xl text-[#23201B]">
            {hasPrices ? fmt(setupFee!) : "Paid once, when your school starts"}
          </dd>
        </div>
        <div className="rounded-2xl bg-[#FAF8F5] p-5">
          <dt className="text-sm font-semibold text-[#5C564D]">Monthly charge</dt>
          <dd className="mt-1">
            <span className="block font-sora font-bold text-xl text-[#23201B]">
              {hasPrices
                ? `${fmt(perStudentMonthly! * students)} / month`
                : `${students.toLocaleString("en-PK")} students × per-student rate`}
            </span>
            <span className="mt-3 block h-2.5 rounded-full bg-[#EBE5D9] overflow-hidden" aria-hidden="true">
              <span className="block h-full bg-gradient-to-r from-[#A37C27] to-[#D4A843] transition-[width]" style={{ width: `${Math.max(4, monthlyShare)}%` }} />
            </span>
            <span className="mt-2 block text-sm text-[#5C564D]">Grows only as your enrolment grows.</span>
          </dd>
        </div>
        {hasPrices && (
          <div className="rounded-2xl bg-[#F6F1E6] p-5">
            <dt className="text-sm font-semibold text-[#5C564D]">First year in total</dt>
            <dd className="mt-1 font-sora font-bold text-xl text-[#23201B]">{fmt(setupFee! + perStudentMonthly! * students * 12)}</dd>
          </div>
        )}
      </dl>

      <Link
        href={`/contact/?students=${students}`}
        className="mt-8 w-full inline-flex justify-center items-center px-7 py-3.5 rounded-full bg-[#23201B] hover:bg-[#3D382F] text-white font-bold text-sm transition-colors"
      >
        Get a quote for {students.toLocaleString("en-PK")} students
      </Link>
    </div>
  );
}
