import { Check, X, ArrowRight } from "lucide-react";

// Server component: the cards rise in with CSS (.sk-reveal), no JavaScript.

const problems = [
  "Paper attendance registers that get lost or never checked",
  "Fee registers and cash slips, with no clear list of who still owes",
  "Calling parents one by one about fees and absences",
  "Excel gradebooks and hand-written results",
  "Staff records spread across files and cupboards",
];

const solutions = [
  "Attendance by class in a minute, on any phone or laptop",
  "Monthly fee invoices, payment records and a live list of defaulters",
  "One-tap WhatsApp reminders and absence alerts in the parent's language",
  "Exam terms, date sheets, marks entry and results for every class",
  "Teacher profiles, timetables and daily staff attendance in one place",
];

export default function ProblemSolution() {
  return (
    <section className="py-24 md:py-32 bg-[#FAF8F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#7A5A17] font-bold block mb-2">
            The Transformation
          </span>
          <h2 className="font-sora font-extrabold text-[#23201B] leading-tight text-3xl sm:text-4xl md:text-5xl">
            Most Schools Still Run on Paper.{" "}
            <span className="text-gradient">Until Now.</span>
          </h2>
          <p className="text-sm md:text-base text-[#4A453E] mt-4">
            Replace paper registers, fee slips, Excel sheets and phone calls with one system the whole school uses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative items-stretch">
          {/* Left: The Legacy Problem */}
          <div
            id="prob-left"
            className="sk-reveal p-8 md:p-10 rounded-3xl bg-white border border-[#EBE8E2] shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-bold text-xs">
                  ✕
                </span>
                <h3 className="font-bold text-lg text-[#23201B] font-sora">The Legacy Paperwork Era</h3>
              </div>

              <ul className="space-y-4">
                {problems.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-[#4A453E]">
                    <div className="w-5 h-5 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X size={12} strokeWidth={2.5} />
                    </div>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#EBE8E2] text-xs text-[#5C564D] font-mono">
              Result: hours of office time every week, and fees nobody followed up.
            </div>
          </div>

          {/* Right: The Skoolms Solution */}
          <div
            id="prob-right"
            className="sk-reveal p-8 md:p-10 rounded-3xl bg-[#FFFDF9] border-2 border-[#C4993C]/40 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-8 rounded-full bg-[#C4993C]/10 text-[#C4993C] flex items-center justify-center font-bold text-xs">
                  ✓
                </span>
                <h3 className="font-bold text-lg text-[#23201B] font-sora">The Skoolms Operating System</h3>
              </div>

              <ul className="space-y-4">
                {solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-[#23201B] font-medium">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#F1EAD9] flex items-center justify-between text-xs font-bold text-[#7A5A17]">
              <span>Result: one set of records, and parents who hear from you on time</span>
              <ArrowRight size={14} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
