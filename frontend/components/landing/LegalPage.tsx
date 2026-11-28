import PageShell from "@/components/marketing/PageShell";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";

/**
 * Shared layout for the Terms and Privacy pages: plain, readable long-form text.
 *
 * LEGAL REVIEW: both pages are plain-language drafts written from how the
 * product works. They have NOT been reviewed by a lawyer. Have them reviewed
 * before relying on them, and update `updated` when the text changes.
 */
export default function LegalPage({
  title,
  updated,
  path,
  children,
}: {
  title: string;
  updated: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-6 pt-12 pb-24">
        <Breadcrumbs trail={[{ name: title, path }]} />
        <h1 className="font-sora font-extrabold text-4xl md:text-5xl leading-tight text-[#23201B]">{title}</h1>
        <p className="mt-3 mb-10 text-sm text-[#5C564D]">Last updated: {updated}</p>
        <div className="sk-prose">{children}</div>
      </article>
    </PageShell>
  );
}
