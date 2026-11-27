import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/marketing/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Visible breadcrumb trail plus BreadcrumbList structured data. The last item is the current page. */
export default function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#5C564D]">
          {full.map((item, i) => {
            const last = i === full.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={14} aria-hidden="true" className="text-[#A09A91]" />}
                {last ? (
                  <span aria-current="page" className="text-[#23201B] font-medium">{item.name}</span>
                ) : (
                  <Link prefetch={false} href={item.path} className="hover:text-[#23201B] underline-offset-4 hover:underline">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(full)} />
    </>
  );
}
