import Link from "next/link";
import { Lightbulb } from "lucide-react";
import type { Block } from "@/lib/marketing/blog";

/** Turns "[text](/path)" inside a string into links; everything else is plain text. */
export function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith("/") ? (
        <Link key={m.index} href={href}>{label}</Link>
      ) : (
        <a key={m.index} href={href} rel="noopener noreferrer">{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Renders article body blocks inside an .sk-prose container. */
export default function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2": return <h2 key={i}>{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "p": return <p key={i}><Inline text={b.text} /></p>;
          case "ul": return <ul key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>;
          case "ol": return <ol key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ol>;
          case "tip":
            return (
              <aside key={i} className="not-prose flex gap-3 rounded-2xl bg-[#F6F1E6] border border-[#EADBBA] p-5 text-[#3D382F]">
                <Lightbulb size={20} aria-hidden="true" className="text-[#7A5A17] flex-shrink-0 mt-1" />
                <p><strong>Tip: </strong><Inline text={b.text} /></p>
              </aside>
            );
        }
      })}
    </>
  );
}
