import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Share image for every page (public/og-image.png, 1200×630). */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Skoolms: school management software for Pakistan. Fees, attendance, results and WhatsApp messages to parents.",
};

/**
 * Metadata for one public page: title, description, canonical URL, Open Graph
 * and Twitter card. `path` is the page's URL path with a trailing slash ("/pricing/").
 *
 * Keep titles to ~60 characters and descriptions to ~155; scripts/check-site.mjs
 * fails the check if they are missing, duplicated or far outside those limits.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  published,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  published?: string;
  modified?: string;
}): Metadata {
  const url = new URL(path, SITE.url).toString();
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE.name,
      locale: "en_PK",
      images: [OG_IMAGE],
      ...(type === "article" ? { publishedTime: published, modifiedTime: modified ?? published } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/** Absolute URL for a site path. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

/** schema.org BreadcrumbList for a trail of { name, path }. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const SOFTWARE_ID = `${SITE.url}/#software`;
