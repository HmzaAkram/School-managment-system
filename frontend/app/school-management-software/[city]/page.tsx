import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { PrimaryButton, WhatsAppButton } from "@/components/marketing/Buttons";
import { CITIES, getCity } from "@/lib/marketing/cities";
import { getFeature } from "@/lib/marketing/features";
import { pageMetadata, absoluteUrl, ORG_ID, SOFTWARE_ID } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const c = getCity((await params).city);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.description, path: `/school-management-software/${c.slug}/` });
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const c = getCity((await params).city);
  if (!c) notFound();
  const path = `/school-management-software/${c.slug}/`;

  return (
    <PageShell>
      <PageHero
        eyebrow={`${c.name}, ${c.province}`}
        title={c.h1}
        lead={c.intro}
        trail={[
          { name: "Schools in Pakistan", path: "/school-management-software/" },
          { name: c.name, path },
        ]}
      >
        <PrimaryButton href="/contact/">Book a demo</PrimaryButton>
        <WhatsAppButton message={`Hello Skoolms Team, I run a school in ${c.name} and would like a demo.`} />
      </PageHero>

      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-[1.6fr_1fr] gap-12 items-start">
        <div className="sk-prose">
          <h2>Running a school in {c.name}</h2>
          {c.context.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        </div>
        <aside className="rounded-3xl bg-white border border-[#EBE5D9] p-7" aria-labelledby="facts">
          <h2 id="facts" className="font-sora font-bold text-lg text-[#23201B] mb-4">{c.name} at a glance</h2>
          <dl className="space-y-4">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-bold uppercase tracking-wide text-[#5C564D]">{f.label}</dt>
                <dd className="mt-0.5 font-medium text-[#23201B]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="bg-white border-y border-[#EBE8E2]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-8">How Skoolms helps schools in {c.name}</h2>
          <ul className="grid sm:grid-cols-2 gap-5">
            {c.uses.map((u) => {
              const f = getFeature(u.feature);
              return (
                <li key={u.title} className="rounded-3xl bg-[#FAF8F5] border border-[#EBE5D9] p-7">
                  <h3 className="font-sora font-semibold text-xl text-[#23201B]">{u.title}</h3>
                  <p className="mt-2 text-[#4A453E] leading-relaxed">{u.text}</p>
                  {f && (
                    <Link href={`/features/${f.slug}/`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5A17]">
                      About {f.name.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="font-sora font-bold text-xl text-[#23201B] mb-4">Other cities</h2>
        <ul className="flex flex-wrap gap-3">
          {CITIES.filter((o) => o.slug !== c.slug).map((o) => (
            <li key={o.slug}>
              <Link href={`/school-management-software/${o.slug}/`} className="inline-block px-4 py-2 rounded-full border border-[#D9D4CC] bg-white text-sm font-medium text-[#23201B] hover:border-[#C4993C]">
                School software in {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title={`Book a demo for your ${c.name} school`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: absoluteUrl(path),
          name: c.title,
          description: c.description,
          about: { "@id": SOFTWARE_ID },
          publisher: { "@id": ORG_ID },
          spatialCoverage: { "@type": "City", name: c.name, containedInPlace: { "@type": "Country", name: "Pakistan" } },
        }}
      />
    </PageShell>
  );
}
