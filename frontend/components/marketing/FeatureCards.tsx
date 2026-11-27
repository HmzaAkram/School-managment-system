import Link from "next/link";
import {
  Users, CheckSquare, CreditCard, ClipboardList, CalendarDays, MessageCircle,
  Smartphone, GraduationCap, BarChart3, Sparkles, ArrowRight,
} from "lucide-react";
import { FEATURES, type Feature } from "@/lib/marketing/features";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>> = {
  "student-records": Users,
  attendance: CheckSquare,
  "fee-management": CreditCard,
  "exams-and-results": ClipboardList,
  timetable: CalendarDays,
  "whatsapp-parent-alerts": MessageCircle,
  "parent-portal": Smartphone,
  "teacher-portal": GraduationCap,
  reports: BarChart3,
  "ai-assistant": Sparkles,
};

export function FeatureIcon({ slug, size = 22 }: { slug: string; size?: number }) {
  const Icon = ICONS[slug] ?? Sparkles;
  return <Icon size={size} aria-hidden={true} className="text-white" />;
}

/** Grid of feature cards; each card links to its feature page with descriptive link text. */
export default function FeatureCards({
  slugs,
  headingLevel = 3,
}: {
  slugs?: string[];
  headingLevel?: 2 | 3;
}) {
  const list: Feature[] = slugs ? slugs.map((s) => FEATURES.find((f) => f.slug === s)!).filter(Boolean) : FEATURES;
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {list.map((f) => (
        <li key={f.slug}>
          <Link
            href={`/features/${f.slug}/`}
            className="group h-full flex flex-col rounded-3xl p-7 bg-white border border-[#EBE5D9] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_48px_rgba(196,153,60,0.14)] hover:-translate-y-1 transition-all"
          >
            <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A37C27] to-[#C4993C] flex items-center justify-center mb-5 shadow-sm">
              <FeatureIcon slug={f.slug} />
            </span>
            <H className="font-sora font-bold text-lg text-[#23201B] mb-2">{f.name}</H>
            <p className="text-[#4A453E] text-[0.95rem] leading-relaxed flex-grow">{f.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5A17]">
              {f.name}: how it works
              <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
