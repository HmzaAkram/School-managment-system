import Breadcrumbs from "@/components/marketing/Breadcrumbs";

/** Top of an inner page: breadcrumbs, eyebrow, the page's single h1, lead text and optional actions. */
export default function PageHero({
  eyebrow,
  title,
  lead,
  trail,
  children,
  narrow = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  trail: { name: string; path: string }[];
  children?: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#EBE8E2] bg-[#FAF8F5]">
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,168,67,0.22) 0%, rgba(250,248,245,0) 70%)" }}
      />
      <div className={`relative mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20 ${narrow ? "max-w-3xl" : "max-w-5xl"}`}>
        <Breadcrumbs trail={trail} />
        {eyebrow && (
          <p className="text-xs font-mono uppercase tracking-[0.14em] font-bold text-[#7A5A17] mb-4">{eyebrow}</p>
        )}
        <h1 className="font-sora font-extrabold text-[#23201B] leading-[1.1] tracking-tight text-4xl md:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        {lead && <p className="mt-6 text-lg md:text-xl text-[#4A453E] leading-relaxed max-w-3xl">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
