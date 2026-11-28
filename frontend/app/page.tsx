import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { SITE, TESTIMONIALS, publicMarket } from "@/lib/site";
import { AUDIENCES } from "@/lib/marketing/audiences";
import { HOME_FAQS } from "@/lib/marketing/faqs";
import { FEATURES } from "@/lib/marketing/features";
import { pageMetadata, ORG_ID, WEBSITE_ID, SOFTWARE_ID } from "@/lib/seo";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import StatsBar from "@/components/landing/StatsBar";
import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import FaqList from "@/components/marketing/FaqList";
import JsonLd from "@/components/marketing/JsonLd";
import ProblemSolution from "@/components/landing/ProblemSolution";
import DashboardPreview from "@/components/landing/DashboardPreview";
import HowItWorks from "@/components/landing/HowItWorks";
import FinalCTA from "@/components/landing/FinalCTA";

const base = pageMetadata({
  title: "Skoolms: School Management Software & ERP for Pakistan",
  description:
    "School management software for Pakistan: fee management with bank challans, attendance, exams and results, a parent portal and WhatsApp reminders in Urdu.",
  path: "/",
});

export const metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    // Markdown copy of this page for AI agents (public/index.md).
    types: { "text/markdown": "/index.md" },
  },
};

// schema.org description of the company, site and product for search engines and AI agents.
function structuredData() {
  const phone = publicMarket().salesPhone;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/apple-touch-icon.png`,
        description: SITE.description,
        email: SITE.email,
        ...(phone ? { telephone: phone } : {}),
        address: {
          "@type": "PostalAddress",
          ...(SITE.locality ? { addressLocality: SITE.locality } : {}),
          addressCountry: SITE.countryCode,
        },
        areaServed: { "@type": "Country", name: SITE.country },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE.email,
            ...(phone ? { telephone: phone } : {}),
            areaServed: SITE.countryCode,
            availableLanguage: ["English", "Urdu"],
          },
        ],
        ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/#webpage`,
        url: `${SITE.url}/`,
        name: "Skoolms: School Management Software & ERP for Pakistan",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": SOFTWARE_ID },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": SOFTWARE_ID,
        name: SITE.name,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "School management system",
        operatingSystem: "Web browser",
        url: SITE.url,
        description: SITE.description,
        provider: { "@id": ORG_ID },
        audience: { "@type": "EducationalAudience", educationalRole: "administrator" },
        featureList: FEATURES.map((f) => f.name),
      },
    ],
  };
}

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData()} />
      <div className="min-h-screen flex flex-col w-full overflow-x-hidden bg-[#FDFBF7] text-[#2D2823]">
        <Navbar />
        <main id="main" className="flex-1 w-full">
          <Hero />
          <StatsBar />
          <ProblemSolution />
          <Features />
          <DashboardPreview />
          <HowItWorks />

          {/* Who it's for */}
          <section className="py-20 md:py-24 bg-[#FAF8F5]" aria-labelledby="audiences-heading">
            <div className="max-w-7xl mx-auto px-6">
              <h2 id="audiences-heading" className="font-sora font-bold text-3xl md:text-4xl text-[#23201B] text-center">
                Built for everyone in the school
              </h2>
              <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {AUDIENCES.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/for/${a.slug}/`}
                      className="group h-full flex flex-col rounded-3xl bg-white border border-[#EBE5D9] p-7 hover:border-[#C4993C] transition-colors"
                    >
                      <h3 className="font-sora font-bold text-lg text-[#23201B]">{a.label}</h3>
                      <p className="mt-2 text-[#4A453E] leading-relaxed flex-grow">{a.h1}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5A17]">
                        Skoolms for {a.label.toLowerCase()}
                        <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Social proof: shown only once real, approved testimonials are added in lib/site.ts. */}
          {TESTIMONIALS.length > 0 && (
            <section className="py-20 md:py-24 bg-white border-y border-[#EBE8E2]" aria-labelledby="testimonials-heading">
              <div className="max-w-6xl mx-auto px-6">
                <h2 id="testimonials-heading" className="font-sora font-bold text-3xl md:text-4xl text-[#23201B] text-center">
                  What schools say
                </h2>
                <ul className="mt-12 grid md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((t) => (
                    <li key={t.name}>
                      <figure className="h-full rounded-3xl bg-[#FAF8F5] border border-[#EBE5D9] p-7">
                        <Quote size={24} aria-hidden="true" className="text-[#C4993C]" />
                        <blockquote className="mt-3 text-[#3D382F] leading-relaxed">{t.quote}</blockquote>
                        <figcaption className="mt-5 text-sm">
                          <span className="block font-bold text-[#23201B]">{t.name}</span>
                          <span className="text-[#5C564D]">{t.role}, {t.school}, {t.city}</span>
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* FAQ preview */}
          <section className="py-20 md:py-24 bg-[#FDFBF7]" aria-labelledby="home-faq-heading">
            <div className="max-w-3xl mx-auto px-6">
              <h2 id="home-faq-heading" className="font-sora font-bold text-3xl md:text-4xl text-[#23201B] text-center mb-10">
                Common questions
              </h2>
              <FaqList items={HOME_FAQS} />
              <p className="mt-8 text-center">
                <Link href="/faq/" className="font-semibold text-[#7A5A17] underline underline-offset-4">
                  Read all questions about setup, pricing and data safety
                </Link>
              </p>
            </div>
          </section>

          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
