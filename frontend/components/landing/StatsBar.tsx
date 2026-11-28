import { publicMarket } from "@/lib/site";

/**
 * Small facts strip under the hero. Server-rendered with the real numbers in
 * the HTML (the old version counted up from 0 in JavaScript, so crawlers and
 * no-JS visitors saw zeros).
 */
const stats = [
  { value: String(publicMarket().messageLanguages.length), label: "Languages for parent messages" },
  { value: "0", label: "Apps parents need to install" },
  { value: "1", label: "Tap to remind a parent" },
  { value: "4", label: "Portals: office, teachers, students, parents" },
];

const schools = ["Private schools", "Academies", "Colleges", "Primary & Montessori"];

export default function StatsBar() {
  return (
    <section aria-label="Skoolms at a glance" className="bg-[#1A1A1A] border-y border-[#2E2A24] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-16">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {stats.map((s) => (
            <div key={s.label} className="text-center sm:text-left flex flex-col-reverse">
              <dt className="text-xs text-[#C9C3B8] font-medium uppercase tracking-wider">{s.label}</dt>
              <dd className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-sora text-[#D4A843] mb-1">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#C9C3B8] uppercase tracking-widest font-mono">Made for:</p>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {schools.map((sch) => (
              <li key={sch} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#E5E0D8]">
                {sch}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
