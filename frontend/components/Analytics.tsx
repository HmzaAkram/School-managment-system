"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Google Analytics 4, only when NEXT_PUBLIC_GA4_ID is set at build time
 * (e.g. NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX in .env.production.local).
 *
 * Loaded after the page is idle so it never slows the first paint, and only
 * on the public website: the login page and the school portals are excluded,
 * because they show student data.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;
const PRIVATE = /^\/(login|admin-dashboard|teacher-dashboard|student-dashboard|super-admin-dashboard)(\/|$)/;

export default function Analytics() {
  const pathname = usePathname() || "/";
  if (!GA_ID || PRIVATE.test(pathname)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga4" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
