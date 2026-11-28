import { notFound } from "next/navigation";
import Link from "next/link";
import { X, Check, ArrowRight } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import FeatureCards from "@/components/marketing/FeatureCards";
import CtaBand from "@/components/marketing/CtaBand";
import { PrimaryButton, WhatsAppButton } from "@/components/marketing/Buttons";
import { AUDIENCES, getAudience } from "@/lib/marketing/audiences";
import { getFeature } from "@/lib/marketing/features";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }) {
  const a = getAudience((await params).audience);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/for/${a.slug}/` });
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const a = getAudience((await params).audience);
  if (!a) notFound();
  const isParent = a.slug === "parents";

  return (
    <PageShell>
      <PageHero
        eyebrow={`For ${a.label.toLowerCase()}`}
        title={a.h1}
        lead={a.intro}
        trail={[{ name: `For ${a.label.toLowerCase()}`, path: `/for/${a.slug}/` }]}
      >
        {isParent ? (
          <PrimaryButton href="/login/">Log in to the parent portal</PrimaryButton>
        ) : (
          <>
            <PrimaryButton href="/contact/">Book a demo</PrimaryButton>
            <WhatsAppButton />
          </>
        )}
      </PageHero>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-8">What Skoolms does for you</h2>
        <ul className="grid sm:grid-cols-2 gap-5">
          {a.jobs.map((j) => {
            const f = getFeature(j.feature);
            return (
              <li key={j.title} className="rounded-3xl bg-white border border-[#EBE5D9] p-7">
                <h3 className="font-sora font-semibold text-xl text-[#23201B]">{j.title}</h3>
                <p className="mt-2 text-[#4A453E] leading-relaxed">{j.text}</p>
                {f && (
                  <Link href={`/features/${f.slug}/`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5A17]">
                    About {f.name.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-white border-y border-[#EBE8E2]">
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-[#FBF3F1] border border-[#F0D9D4] p-7">
            <h2 className="font-sora font-bold text-xl text-[#23201B] mb-4">Without Skoolms</h2>
            <ul className="space-y-3">
              {a.before.map((t) => (
                <li key={t} className="flex gap-3 text-[#4A453E]"><X size={18} aria-hidden="true" className="mt-0.5 text-[#A3352B] flex-shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-[#EEF7F1] border border-[#CBE6D5] p-7">
            <h2 className="font-sora font-bold text-xl text-[#23201B] mb-4">With Skoolms</h2>
            <ul className="space-y-3">
              {a.after.map((t) => (
                <li key={t} className="flex gap-3 text-[#3D382F]"><Check size={18} aria-hidden="true" className="mt-0.5 text-[#1B7F4B] flex-shrink-0" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-6">Features you&apos;ll use most</h2>
        <FeatureCards slugs={a.features} />
        <p className="mt-8 text-[#4A453E]">
          Also see Skoolms for{" "}
          {AUDIENCES.filter((o) => o.slug !== a.slug).map((o, i, arr) => (
            <span key={o.slug}>
              <Link href={`/for/${o.slug}/`} className="text-[#7A5A17] underline underline-offset-4">{o.label.toLowerCase()}</Link>
              {i < arr.length - 2 ? ", " : i === arr.length - 2 ? " and " : "."}
            </span>
          ))}
        </p>
      </section>

      {isParent ? (
        <CtaBand
          title="Does your child's school use Skoolms?"
          text="Ask the school office for your login. If your school doesn't use Skoolms yet, tell them about it: they can book a free demo."
        />
      ) : (
        <CtaBand />
      )}
    </PageShell>
  );
}
