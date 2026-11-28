import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

/**
 * Public-site header. A server component: no JavaScript is shipped for it.
 * - The reading progress bar is CSS-only (scroll-driven animation).
 * - The mobile menu is a <details> element, so it works without JavaScript.
 * The logged-in dashboards have their own header and don't use this.
 */
const navLinks = [
  { name: "Features", href: "/features/" },
  { name: "Pricing", href: "/pricing/" },
  { name: "FAQ", href: "/faq/" },
  { name: "Blog", href: "/blog/" },
  { name: "About", href: "/about/" },
];

function Logo() {
  return (
    <Link prefetch={false} href="/" className="flex items-center gap-3 flex-shrink-0 group" aria-label="Skoolms home">
      <span
        aria-hidden="true"
        className="w-9 h-9 rounded-xl bg-[#23201B] flex items-center justify-center text-[#D4A843] font-bold text-sm shadow-sm border border-[#3D382F] group-hover:scale-105 transition-transform"
      >
        <span className="font-serif italic font-bold">SK</span>
      </span>
      <span className="font-serif font-bold text-2xl text-[#23201B] tracking-tight">
        Skoolms<span className="text-[#8A6516] font-sans text-lg">.</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  return (
    <>
      <a href="#main" className="sk-skip-link">Skip to content</a>

      <div
        aria-hidden="true"
        className="sk-scroll-progress fixed top-0 left-0 right-0 h-[2px] z-[9999] pointer-events-none"
        style={{ background: "linear-gradient(90deg, #C4993C, #D4A843)" }}
      />

      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#EBE8E2]/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Logo />

          <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link prefetch={false}
                    href={link.href}
                    className="text-[#4A453E] hover:text-[#23201B] font-sans text-sm font-medium transition-colors relative group py-1"
                  >
                    {link.name}
                    <span aria-hidden="true" className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#C4993C] transition-all duration-300 group-hover:w-full rounded-full" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 border-l border-[#EBE8E2] pl-6">
              <Link prefetch={false}
                href="/login/"
                className="text-[#23201B] hover:bg-white font-sans text-xs font-semibold px-4 py-2.5 rounded-full border border-[#D9D4CC] transition-all"
              >
                Log in
              </Link>
              <Link prefetch={false}
                href="/contact/"
                className="bg-[#23201B] hover:bg-[#3D382F] text-white px-5 py-2.5 rounded-full font-sans text-xs font-bold shadow-md hover:shadow-lg transition-all inline-flex items-center gap-1.5"
              >
                Book a demo
                <ArrowUpRight size={13} aria-hidden="true" className="text-[#D4A843]" />
              </Link>
            </div>
          </nav>

          {/* Mobile menu: <details> opens and closes without JavaScript. */}
          <details className="sk-menu group lg:hidden relative">
            <summary className="cursor-pointer text-[#23201B] p-2 rounded-lg block" aria-label="Menu">
              <Menu size={24} aria-hidden="true" className="group-open:hidden" />
              <X size={24} aria-hidden="true" className="hidden group-open:block" />
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-[-1.5rem] top-[3.25rem] w-screen max-w-[100vw] bg-[#FAF8F5] border-b border-[#EBE8E2] shadow-lg"
            >
              <ul className="px-6 py-4 flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link prefetch={false}
                      href={link.href}
                      className="block text-[#23201B] font-semibold text-base py-3 border-b border-[#EBE8E2]/70"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li className="flex flex-col gap-2 pt-4">
                  <Link prefetch={false}
                    href="/contact/"
                    className="text-center bg-[#23201B] text-white font-bold text-sm py-3 rounded-full shadow-md"
                  >
                    Book a demo
                  </Link>
                  <Link prefetch={false}
                    href="/login/"
                    className="text-center text-[#23201B] font-bold text-sm py-3 rounded-full border border-[#D9D4CC] bg-white"
                  >
                    Log in
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
