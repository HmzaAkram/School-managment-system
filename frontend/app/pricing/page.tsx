import Link from "next/link";
import { Check } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import PriceEstimator from "@/components/marketing/PriceEstimator";
import FaqList from "@/components/marketing/FaqList";
import CtaBand from "@/components/marketing/CtaBand";
import { FAQ_GROUPS } from "@/lib/marketing/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing: Setup Fee + Per-Student Monthly | Skoolms",
  description:
    "How Skoolms pricing works: a one-time setup fee plus a monthly charge per enrolled student. See how cost changes with school size and get a quote.",
  path: "/pricing/",
});

const included = [
  "Every feature: student records, attendance, fees, exams, timetable, reports",
  "Portals for the office, teachers, parents and students",
  "WhatsApp fee reminders and absence alerts in English, Urdu and Roman Urdu",
  "AI assistant for quick questions about your records",
  "Help setting up your classes, fees and student list",
  "Support on WhatsApp and email",
];

export default function PricingPage() {
  const pricingFaqs = FAQ_GROUPS.find((g) => g.title === "Pricing")?.items ?? [];
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title="Simple pricing that grows with your school"
        lead="Skoolms has two parts to its price: a one-time setup fee when your school starts, and a monthly charge for each enrolled student. A small school pays less than a large one, and nothing is charged per teacher, per parent or per message."
        trail={[{ name: "Pricing", path: "/pricing/" }]}
      />

      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="font-sora font-bold text-3xl text-[#23201B]">How the cost is worked out</h2>
          <ol className="mt-8 space-y-6">
            <li className="flex gap-4">
              <span className="w-9 h-9 rounded-full bg-[#23201B] text-[#D4A843] font-bold flex items-center justify-center flex-shrink-0">1</span>
              <div>
                <h3 className="font-sora font-semibold text-lg text-[#23201B]">One-time setup fee</h3>
                <p className="mt-1 text-[#4A453E] leading-relaxed">Covers setting up your school: classes, sections, subjects, fee structures, staff and your existing student list.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="w-9 h-9 rounded-full bg-[#23201B] text-[#D4A843] font-bold flex items-center justify-center flex-shrink-0">2</span>
              <div>
                <h3 className="font-sora font-semibold text-lg text-[#23201B]">Monthly charge per student</h3>
                <p className="mt-1 text-[#4A453E] leading-relaxed">Each month you pay for the students enrolled. When enrolment grows, so does the charge; when it falls, so does the bill.</p>
              </div>
            </li>
          </ol>

          <h2 className="mt-12 font-sora font-bold text-2xl text-[#23201B]">Included for every school</h2>
          <ul className="mt-5 space-y-3">
            {included.map((item) => (
              <li key={item} className="flex gap-3 text-[#4A453E]">
                <Check size={18} aria-hidden="true" className="mt-0.5 text-[#1B7F4B] flex-shrink-0" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:sticky lg:top-28">
          <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-5">Estimate for your school</h2>
          <PriceEstimator />
          <p className="mt-4 text-sm text-[#5C564D]">
            Prices are quoted per school. Tell us your number of students and we&apos;ll send you the exact setup fee and monthly charge.
          </p>
        </div>
      </section>

      {pricingFaqs.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 pb-20">
          <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-6">Pricing questions</h2>
          <FaqList items={pricingFaqs} />
          <p className="mt-6 text-[#4A453E]">
            Comparing options? Read{" "}
            <Link href="/blog/choosing-school-management-software-pakistan/" className="text-[#7A5A17] underline underline-offset-4">
              what to look for in school management software in Pakistan
            </Link>
            .
          </p>
        </section>
      )}

      <CtaBand title="Get a quote for your school" text="Tell us how many students you have. We'll send the setup fee and monthly charge, and show you Skoolms working with your classes." />
    </PageShell>
  );
}
