import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { SITE, publicMarket } from "@/lib/site";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
// Client component that only touches the browser inside useEffect. It can't be
// loaded with `dynamic(..., { ssr: false })` here: that is not allowed in a
// Server Component and made `next build` fail.
import LenisProvider from "@/components/providers/LenisProvider";

// Above the fold: Navbar + Hero load immediately
// Below the fold: lazy load everything else
const StatsBar = dynamic(() => import("@/components/landing/StatsBar"));
const ProblemSolution = dynamic(() => import("@/components/landing/ProblemSolution"));
const Features = dynamic(() => import("@/components/landing/Features"));
const DashboardPreview = dynamic(() => import("@/components/landing/DashboardPreview"));
const HowItWorks = dynamic(() => import("@/components/landing/HowItWorks"));
const FinalCTA = dynamic(() => import("@/components/landing/FinalCTA"));
const Footer = dynamic(() => import("@/components/landing/Footer"));

function SectionFallback() {
  return <div className="py-20" />;
}

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    // Markdown copy of this page for AI agents (public/index.md).
    types: { "text/markdown": "/index.md" },
  },
};

// schema.org description of the company, site and product for search engines and AI agents.
function structuredData() {
  const phone = publicMarket().salesPhone;
  const org = `${SITE.url}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: SITE.name,
        url: SITE.url,
        // Add `logo: \`${SITE.url}/logo.png\`` once a logo file exists in public/.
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
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/#webpage`,
        url: `${SITE.url}/`,
        name: "Skoolms — School Management System",
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": `${SITE.url}/#software` },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE.url}/#software`,
        name: SITE.name,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "School management system",
        operatingSystem: "Web browser",
        url: SITE.url,
        description: SITE.description,
        provider: { "@id": org },
        audience: { "@type": "EducationalAudience", educationalRole: "administrator" },
        featureList: [
          "Student profiles with parent contacts, attendance and fee status",
          "Class attendance with WhatsApp absence alerts to parents",
          "Monthly fee invoices, 3-part bank challans and overdue-fee reminders",
          "Exam terms, date sheets, marks entry and results",
          "Notices, homework diaries and a parent portal",
          "Teacher profiles, timetables and staff attendance",
          "Dashboards for attendance, fee collection and results",
        ],
      },
    ],
  };
}

export default function Home() {
  return (
    <LenisProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen flex flex-col w-full overflow-x-hidden" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
        <Navbar />
        <main className="flex-1 w-full">
          <Hero />
          <Suspense fallback={<SectionFallback />}>
            <StatsBar />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ProblemSolution />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Features />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <DashboardPreview />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <HowItWorks />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <FinalCTA />
          </Suspense>
        </main>
        <Suspense fallback={<SectionFallback />}>
          <Footer />
        </Suspense>
      </div>
    </LenisProvider>
  );
}
