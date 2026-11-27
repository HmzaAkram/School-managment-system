import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { SITE, demoWhatsAppLink, publicMarket, siteLocation } from "@/lib/site";
import { FEATURES } from "@/lib/marketing/features";
import { AUDIENCES } from "@/lib/marketing/audiences";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "All features", href: "/features/" },
      ...FEATURES.slice(0, 6).map((f) => ({ label: f.name, href: `/features/${f.slug}/` })),
    ],
  },
  {
    title: "Who it's for",
    links: [
      ...AUDIENCES.map((a) => ({ label: a.label, href: `/for/${a.slug}/` })),
      { label: "Schools in Pakistan", href: "/school-management-software/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Pricing", href: "/pricing/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Blog", href: "/blog/" },
      { label: "Log in", href: "/login/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Contact and demo", href: "/contact/" },
      { label: "Privacy Policy", href: "/privacy/" },
      { label: "Terms of Service", href: "/terms/" },
    ],
  },
];

export default function Footer() {
  const phone = publicMarket().salesPhone;
  const whatsapp = demoWhatsAppLink();

  return (
    <footer className="pt-20 pb-10 bg-[#23201B] border-t border-[#3D382F] text-[#C9C3B8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-16">
          {/* Brand and contact */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 flex flex-col gap-5">
            <Link prefetch={false} href="/" className="flex items-center gap-3" aria-label="Skoolms home">
              <span aria-hidden="true" className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center text-[#23201B] font-bold text-sm">
                SK
              </span>
              <span className="font-sora font-bold text-lg text-white">Skoolms</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              School management software for Pakistan: fees, attendance, results and WhatsApp messages to parents in one place.
            </p>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-white">
                  <Mail size={14} aria-hidden="true" className="text-[#D4A843]" />
                  {SITE.email}
                </a>
              </li>
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2 hover:text-white">
                    <Phone size={14} aria-hidden="true" className="text-[#D4A843]" />
                    {phone}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                    <MessageCircle size={14} aria-hidden="true" className="text-[#D4A843]" />
                    Chat on WhatsApp
                  </a>
                </li>
              )}
              <li>{siteLocation()}</li>
            </ul>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <h2 className="font-sora font-semibold text-white text-sm mb-1">{col.title}</h2>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link prefetch={false} href={l.href} className="text-sm hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-[#3D382F] text-sm">
          <p>© {new Date().getFullYear()} Skoolms. All rights reserved.</p>
          <p>Made for schools in {SITE.country}.</p>
        </div>
      </div>
    </footer>
  );
}
