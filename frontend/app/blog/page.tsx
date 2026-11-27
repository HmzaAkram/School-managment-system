import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/marketing/PageShell";
import PageHero from "@/components/marketing/PageHero";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { POSTS } from "@/lib/marketing/blog";
import { pageMetadata, absoluteUrl, ORG_ID } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skoolms Blog: Guides for School Owners and Principals",
  description:
    "Practical guides for school owners and principals in Pakistan: moving from paper registers, cutting fee defaults and choosing school management software.",
  path: "/blog/",
});

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        title="Guides for running a school"
        lead="Practical, plain-language guides for school owners and principals: fees, attendance, records and choosing the right tools."
        trail={[{ name: "Blog", path: "/blog/" }]}
      />

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="sr-only">Articles</h2>
        <ul className="grid gap-6">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="rounded-3xl bg-white border border-[#EBE5D9] p-7 md:p-9 hover:shadow-[0_16px_48px_rgba(196,153,60,0.12)] transition-shadow">
                <p className="text-sm text-[#5C564D]">
                  <time dateTime={p.published}>{dateFmt.format(new Date(p.published))}</time> · {p.readingMinutes} min read
                </p>
                <h3 className="mt-2 font-sora font-bold text-2xl text-[#23201B] leading-snug">
                  <Link href={`/blog/${p.slug}/`} className="hover:underline underline-offset-4">{p.title}</Link>
                </h3>
                <p className="mt-3 text-[#4A453E] leading-relaxed">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}/`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5A17]" aria-label={`Read: ${p.title}`}>
                  Read the guide <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          url: absoluteUrl("/blog/"),
          name: "Skoolms Blog",
          publisher: { "@id": ORG_ID },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(`/blog/${p.slug}/`),
            datePublished: p.published,
          })),
        }}
      />
    </PageShell>
  );
}
