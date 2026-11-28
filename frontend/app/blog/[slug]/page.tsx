import { notFound } from "next/navigation";
import Link from "next/link";
import PageShell from "@/components/marketing/PageShell";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import RichText from "@/components/marketing/RichText";
import FeatureCards from "@/components/marketing/FeatureCards";
import CtaBand from "@/components/marketing/CtaBand";
import JsonLd from "@/components/marketing/JsonLd";
import { POSTS, getPost } from "@/lib/marketing/blog";
import { pageMetadata, absoluteUrl, ORG_ID } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.seoTitle} | Skoolms`,
    description: p.description,
    path: `/blog/${p.slug}/`,
    type: "article",
    published: p.published,
    modified: p.updated,
  });
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const others = POSTS.filter((o) => o.slug !== p.slug);

  return (
    <PageShell>
      <article>
        <header className="border-b border-[#EBE8E2]">
          <div className="max-w-3xl mx-auto px-6 pt-12 pb-12">
            <Breadcrumbs trail={[{ name: "Blog", path: "/blog/" }, { name: p.title, path }]} />
            <h1 className="font-sora font-extrabold text-[#23201B] text-3xl md:text-5xl leading-[1.15] tracking-tight">{p.title}</h1>
            <p className="mt-5 text-lg text-[#4A453E] leading-relaxed">{p.excerpt}</p>
            <p className="mt-6 text-sm text-[#5C564D]">
              By {p.author} · <time dateTime={p.published}>{dateFmt.format(new Date(p.published))}</time> · {p.readingMinutes} min read
            </p>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-6 py-12 sk-prose">
          <RichText blocks={p.body} />
        </div>
      </article>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-6">Related features</h2>
        <FeatureCards slugs={p.related} />
      </section>

      {others.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 pb-20">
          <h2 className="font-sora font-bold text-2xl text-[#23201B] mb-4">More guides</h2>
          <ul className="space-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/blog/${o.slug}/`} className="text-lg text-[#7A5A17] underline underline-offset-4 hover:text-[#23201B]">{o.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          datePublished: p.published,
          dateModified: p.updated,
          author: { "@type": "Organization", name: p.author, url: absoluteUrl("/about/") },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl("/og-image.png"),
          inLanguage: "en",
        }}
      />
    </PageShell>
  );
}
