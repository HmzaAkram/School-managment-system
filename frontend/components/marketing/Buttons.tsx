import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { demoWhatsAppLink } from "@/lib/site";

export function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#23201B] hover:bg-[#3D382F] text-white font-bold text-sm shadow-lg transition-colors"
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" className="text-[#D4A843]" />
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D9D4CC] bg-white hover:bg-[#F3EFE8] text-[#23201B] font-bold text-sm transition-colors"
    >
      {children}
    </Link>
  );
}

/** WhatsApp click-to-chat, shown only when a sales number is configured. */
export function WhatsAppButton({ message, label = "Chat on WhatsApp" }: { message?: string; label?: string }) {
  const href = demoWhatsAppLink(message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B7F4B] hover:bg-[#15683D] text-white font-bold text-sm transition-colors"
    >
      <MessageCircle size={16} aria-hidden="true" />
      {label}
    </a>
  );
}
