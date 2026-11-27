import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import FeatureCards from "@/components/marketing/FeatureCards";
import FaqList from "@/components/marketing/FaqList";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { PrimaryButton, WhatsAppButton } from "@/components/marketing/Buttons";
import { FEATURES, getFeature } from "@/lib/marketing/features";
import { pageMetadata, ORG_ID, absoluteUrl } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const f = getFeature((await params).slug);
  if (!f) return {};
  return pageMetadata({ title: f.title, description: f.description, path: `/features/${f.slug}/` });
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const f = getFeature((await params).slug);
  if (!f) notFound();
  const path = `/features/${f.slug}/`;

  return (
    <PageShell>
      <PageHero
        eyebrow={f.name}
        title={f.h1}
        lead={f.intro}
        trail={[
          { name: "Features", path: "/features/" },
          { name: f.name, path },
        ]}
      >
        <PrimaryButton href="/contact/">Book a demo</PrimaryButton>
        <WhatsAppButton message={`Hello Skoolms Team, I'd like to know more about ${f.name.toLowerCase()} for our school.`} />
      </PageHero>

      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-4">The problem</h2>
          <p className="text-[#4A453E] text-lg leading-relaxed">{f.problem}</p>
        </div>
        <div className="rounded-3xl bg-white border border-[#EBE5D9] p-7">
          <h2 className="font-sora font-bold text-lg text-[#23201B] mb-3">Used by</h2>
          <ul className="flex flex-wrap gap-2">
            {f.usedBy.map((u) => (
              <li key={u} className="px-3 py-1.5 rounded-full bg-[#F6F1E6] text-[#4A453E] text-sm font-medium">{u}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white border-y border-[#EBE8E2]">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-10">What you can do</h2>
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {f.capabilities.map((c) => (
              <li key={c.title} className="flex gap-4">
                <span className="mt-1 w-7 h-7 rounded-full bg-[#EAF5EE] flex items-center justify-center flex-shrink-0">
                  <Check size={15} aria-hidden="true" className="text-[#1B7F4B]" strokeWidth={3} />
                </span>
                <div>
                  <h3 className="font-sora font-semibold text-lg text-[#23201B]">{c.title}</h3>
                  <p className="mt-1 text-[#4A453E] leading-relaxed">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {f.faqs.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-6">Questions about {f.name.toLowerCase()}</h2>
          <FaqList items={f.faqs} />
          <p className="mt-6 text-[#4A453E]">
            More answers on the <Link href="/faq/" className="text-[#7A5A17] underline underline-offset-4">Skoolms FAQ</Link>.
          </p>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-6">Works together with</h2>
        <FeatureCards slugs={f.related} />
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${absoluteUrl(path)}#webpage`,
          url: absoluteUrl(path),
          name: f.title,
          description: f.description,
          about: {
            "@type": "SoftwareApplication",
            name: `Skoolms ${f.name}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web browser",
            featureList: f.capabilities.map((c) => c.title),
            provider: { "@id": ORG_ID },
          },
        }}
      />
    </PageShell>
  );
}
