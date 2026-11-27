import Link from "next/link";
import FeatureCards from "@/components/marketing/FeatureCards";

/**
 * Home page features overview. Server-rendered and visible without JavaScript
 * (the previous version started at opacity 0 until framer-motion ran).
 */
export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden bg-[#FDFBF7]" aria-labelledby="features-heading">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(ellipse,rgba(196,153,60,0.07) 0%,transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="inline-block font-mono text-xs uppercase tracking-[0.15em] font-semibold mb-4 px-3 py-1 rounded-full bg-[#C4993C]/10 text-[#7A5A17]">
            Platform features
          </p>
          <h2 id="features-heading" className="font-sora font-bold leading-tight mb-5 text-[#2D2823]" style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}>
            Everything your school office needs
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-[#4A453E]">
            One system for student records, attendance, fees, exams and results, with parents kept informed on WhatsApp.
          </p>
        </div>

        <FeatureCards slugs={["student-records", "attendance", "fee-management", "exams-and-results", "whatsapp-parent-alerts", "parent-portal"]} />

        <p className="mt-12 text-center">
          <Link href="/features/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D9D4CC] bg-white font-bold text-sm text-[#23201B] hover:border-[#C4993C]">
            See all 10 features, including timetable, reports and the AI assistant
          </Link>
        </p>
      </div>
    </section>
  );
}
