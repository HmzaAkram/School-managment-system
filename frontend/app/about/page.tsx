import { MessageCircle, Smartphone, Lock, Eye } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { SITE } from "@/lib/site";
import { pageMetadata, ORG_ID, absoluteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Skoolms: School Software Built in Pakistan",
  description:
    "Why Skoolms exists: school management software built for how Pakistani schools really run, with fees, attendance and parents on WhatsApp, not paper registers.",
  path: "/about/",
});

/**
 * TODO (owner): add the real people behind Skoolms. The section below stays
 * hidden while this list is empty. Do not add anyone without their permission.
 * The previous page listed six invented team members; they were removed.
 */
const FOUNDERS: { name: string; role: string; bio: string }[] = [];

const principles = [
  { icon: MessageCircle, title: "Meet parents where they are", text: "Parents read WhatsApp, in their own language. So Skoolms sends fee reminders and absence alerts there, in English, Urdu or Roman Urdu, instead of asking parents to install another app." },
  { icon: Smartphone, title: "Work on the phones schools already have", text: "Teachers mark attendance on their own phones and parents check the portal in a browser. No computers to buy, nothing to install." },
  { icon: Eye, title: "Show the numbers that matter", text: "Owners and principals should know who has paid, who is absent and how results look on any day, not at the end of the month." },
  { icon: Lock, title: "Treat school data with care", text: "Student and parent information belongs to the school. Each school's data is kept separate, and every user sees only what their role allows." },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Skoolms"
        title="School software built for how Pakistani schools really run"
        lead="Skoolms started from a simple observation: most schools in Pakistan run on registers, Excel files and phone calls, and the software built elsewhere doesn't fit how they actually collect fees and talk to parents."
        trail={[{ name: "About", path: "/about/" }]}
        narrow
      />

      <section className="max-w-3xl mx-auto px-6 py-16 sk-prose">
        <h2>Why we built it</h2>
        <p>
          In a typical private school, the fee register, the attendance registers and the result files are kept by different people.
          Answering a parent&apos;s simple question, such as whether their child was in school or how much they owe, means
          checking several of them. Fee reminders go out when someone finds the time, and many families only hear about a problem
          when it has grown.
        </p>
        <p>
          We wanted one place where the office, teachers, parents and the owner each see what they need: fees with partial payments
          and bank challans, attendance marked on a phone, exams and results without hand-written result files, and messages to
          parents on WhatsApp in the language they read.
        </p>
        <h2>Who it&apos;s for</h2>
        <p>
          Private schools, academies, colleges and primary and Montessori schools in {SITE.country}, from a single campus to several.
          Skoolms is priced per enrolled student, so a small school isn&apos;t paying for a large school&apos;s system.
        </p>
      </section>

      <section className="bg-white border-y border-[#EBE8E2]">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-10">What guides the product</h2>
          <ul className="grid sm:grid-cols-2 gap-8">
            {principles.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#A37C27] to-[#C4993C] flex items-center justify-center flex-shrink-0">
                  <p.icon size={20} aria-hidden="true" className="text-white" />
                </span>
                <div>
                  <h3 className="font-sora font-semibold text-lg text-[#23201B]">{p.title}</h3>
                  <p className="mt-1 text-[#4A453E] leading-relaxed">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {FOUNDERS.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="font-sora font-bold text-3xl text-[#23201B] mb-8">The people behind Skoolms</h2>
          <ul className="grid sm:grid-cols-2 gap-6">
            {FOUNDERS.map((f) => (
              <li key={f.name} className="rounded-3xl bg-white border border-[#EBE5D9] p-7">
                <h3 className="font-sora font-bold text-lg text-[#23201B]">{f.name}</h3>
                <p className="text-sm font-semibold text-[#7A5A17]">{f.role}</p>
                <p className="mt-3 text-[#4A453E] leading-relaxed">{f.bio}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand title="Talk to the team building Skoolms" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/about/"),
          name: "About Skoolms",
          about: { "@id": ORG_ID },
        }}
      />
    </PageShell>
  );
}
