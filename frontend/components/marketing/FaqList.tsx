import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/marketing/faqs";

/** Questions as <details>: readable and usable without JavaScript. */
export default function FaqList({ items, headingLevel = 3 }: { items: Faq[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="divide-y divide-[#EBE5D9] border-y border-[#EBE5D9]">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex items-start justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <H className="font-sora font-semibold text-lg text-[#23201B] leading-snug">{f.q}</H>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="mt-1 flex-shrink-0 text-[#7A5A17] transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 text-[#4A453E] leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
