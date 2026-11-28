import Link from "next/link";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import FaqList from "@/components/marketing/FaqList";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { FAQ_GROUPS, ALL_FAQS } from "@/lib/marketing/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "School Management Software FAQ | Skoolms",
  description:
    "Answers to what schools ask before choosing Skoolms: setup time, moving existing records, training, data safety, pricing, Urdu support, slow internet and support.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQ"
        title="Questions schools ask us"
        lead="Straight answers about setup, pricing, data safety, Urdu support and what happens on a slow connection. If your question isn't here, ask us on WhatsApp."
        trail={[{ name: "FAQ", path: "/faq/" }]}
        narrow
      />

      <div className="max-w-3xl mx-auto px-6 py-16 space-y-14">
        {FAQ_GROUPS.map((g) => (
          <section key={g.title} aria-labelledby={`faq-${g.title.toLowerCase().replace(/\W+/g, "-")}`}>
            <h2 id={`faq-${g.title.toLowerCase().replace(/\W+/g, "-")}`} className="font-sora font-bold text-2xl text-[#23201B] mb-4">{g.title}</h2>
            <FaqList items={g.items} />
          </section>
        ))}
        <p className="text-[#4A453E]">
          Want to see it first? Browse the <Link href="/features/" className="text-[#7A5A17] underline underline-offset-4">features</Link> or read{" "}
          <Link href="/pricing/" className="text-[#7A5A17] underline underline-offset-4">how pricing works</Link>.
        </p>
      </div>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ALL_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </PageShell>
  );
}
