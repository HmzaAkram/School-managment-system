import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import FeatureCards from "@/components/marketing/FeatureCards";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { PrimaryButton, SecondaryButton } from "@/components/marketing/Buttons";
import { FEATURES } from "@/lib/marketing/features";
import { pageMetadata, absoluteUrl, SOFTWARE_ID } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "School Management Software Features | Skoolms",
  description:
    "Every Skoolms feature: student records, attendance, fee management, exams and results, timetable, WhatsApp parent alerts, parent and teacher portals, reports.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Features"
        title="Everything a school office does, in one system"
        lead="Skoolms covers the work that fills a school office's week: student records, attendance, fees, exams and results, the timetable, and keeping parents informed on WhatsApp. Each part works on its own and shares the same student records."
        trail={[{ name: "Features", path: "/features/" }]}
      >
        <PrimaryButton href="/contact/">Book a demo</PrimaryButton>
        <SecondaryButton href="/pricing/">See how pricing works</SecondaryButton>
      </PageHero>

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20" aria-labelledby="modules">
        <h2 id="modules" className="sr-only">Feature modules</h2>
        <FeatureCards />
      </section>

      <section className="bg-white border-y border-[#EBE8E2]">
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="font-sora font-bold text-xl text-[#23201B] mb-2">Works on any phone</h2>
            <p className="text-[#4A453E] leading-relaxed">Skoolms runs in the browser. Teachers, office staff and parents use the phones they already have; nothing to install.</p>
          </div>
          <div>
            <h2 className="font-sora font-bold text-xl text-[#23201B] mb-2">One login per role</h2>
            <p className="text-[#4A453E] leading-relaxed">The office, teachers, parents and students each see only what their role needs, from the same records.</p>
          </div>
          <div>
            <h2 className="font-sora font-bold text-xl text-[#23201B] mb-2">Parents on WhatsApp</h2>
            <p className="text-[#4A453E] leading-relaxed">Fee reminders and absence alerts go out from your school&apos;s own WhatsApp in English, Urdu or Roman Urdu.</p>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Skoolms features",
          itemListElement: FEATURES.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: f.name,
            url: absoluteUrl(`/features/${f.slug}/`),
          })),
          about: { "@id": SOFTWARE_ID },
        }}
      />
    </PageShell>
  );
}
