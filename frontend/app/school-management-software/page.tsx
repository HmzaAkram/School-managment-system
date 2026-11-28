import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import FeatureCards from "@/components/marketing/FeatureCards";
import CtaBand from "@/components/marketing/CtaBand";
import { PrimaryButton, SecondaryButton } from "@/components/marketing/Buttons";
import { CITIES } from "@/lib/marketing/cities";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "School Management Software in Pakistan | Skoolms",
  description:
    "School management software for Pakistani schools: PKR fees and bank challans, attendance, exams for BISE, FBISE and Cambridge, and WhatsApp messages in Urdu.",
  path: "/school-management-software/",
});

const fits = [
  { title: "Fees in rupees, the way schools collect them", text: "Fee structures per class, bulk invoices, partial payments and 3-part bank challans that parents print at home." },
  { title: "Messages parents read", text: "Fee reminders and absence alerts on WhatsApp in English, Urdu or Roman Urdu, from your school's own number." },
  { title: "Any exam board", text: "Set up your own exam terms and date sheets, whether you prepare students for a BISE, FBISE, the Karachi boards or Cambridge." },
  { title: "Phones and ordinary mobile data", text: "Light pages that work in any phone browser. Teachers and parents don't install anything." },
];

export default function PakistanHub() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pakistan"
        title="School management software made for schools in Pakistan"
        lead="Skoolms is a school ERP built around how Pakistani schools actually run: monthly fees in rupees with bank challans, attendance on teachers' phones, exams for local boards, and parents reached on WhatsApp in Urdu."
        trail={[{ name: "Schools in Pakistan", path: "/school-management-software/" }]}
      >
        <PrimaryButton href="/contact/">Book a demo</PrimaryButton>
        <SecondaryButton href="/pricing/">How pricing works</SecondaryButton>
      </PageHero>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-8">Built for how Pakistani schools work</h2>
        <ul className="grid sm:grid-cols-2 gap-5">
          {fits.map((f) => (
            <li key={f.title} className="rounded-3xl bg-white border border-[#EBE5D9] p-7">
              <h3 className="font-sora font-semibold text-xl text-[#23201B]">{f.title}</h3>
              <p className="mt-2 text-[#4A453E] leading-relaxed">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white border-y border-[#EBE8E2]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-sora font-bold text-3xl text-[#23201B]">Skoolms in your city</h2>
          <p className="mt-3 text-[#4A453E] max-w-2xl">Each city has its own exam board, regulator and local challenges. See what matters for schools where you are.</p>
          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/school-management-software/${c.slug}/`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#EBE5D9] bg-[#FAF8F5] p-5 hover:border-[#C4993C] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <MapPin size={18} aria-hidden="true" className="text-[#7A5A17]" />
                    <span>
                      <span className="block font-sora font-semibold text-[#23201B]">School software in {c.name}</span>
                      <span className="block text-sm text-[#5C564D]">{c.province}</span>
                    </span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" className="text-[#7A5A17] group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-8">Main features</h2>
        <FeatureCards slugs={["fee-management", "attendance", "exams-and-results", "whatsapp-parent-alerts", "parent-portal", "reports"]} />
      </section>

      <CtaBand />
    </PageShell>
  );
}
