import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/marketing/PageShell";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Skoolms" },
  description: "The page you were looking for isn't here.",
  robots: { index: false },
};

const links = [
  { href: "/", label: "Home page" },
  { href: "/features/", label: "Features" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Book a demo" },
  { href: "/login/", label: "Log in to your school" },
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="font-mono text-sm font-bold text-[#7A5A17]">404</p>
        <h1 className="mt-3 font-sora font-extrabold text-4xl md:text-5xl text-[#23201B]">We couldn&apos;t find that page</h1>
        <p className="mt-5 text-lg text-[#4A453E]">
          The link may be old, or the page may have moved. One of these should get you where you need to go:
        </p>
        <ul className="mt-10 grid sm:grid-cols-2 gap-3 text-left">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block rounded-2xl border border-[#EBE5D9] bg-white px-5 py-4 font-semibold text-[#23201B] hover:border-[#C4993C]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
