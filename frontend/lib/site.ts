/**
 * Public-site (marketing) settings per country: who prospects contact and
 * which currency the sample numbers use.
 *
 * This is deliberately static instead of coming from the API: the landing,
 * login and contact pages must keep working when the backend is down.
 * School portals do NOT use this file; their rules come from the backend
 * country packs (backend/config/countries.php) via `user.market`.
 *
 * Which country the public site targets is set per deployment:
 *   NEXT_PUBLIC_MARKET=AE                     (AE | PK | SG, default PK)
 *   NEXT_PUBLIC_SALES_PHONE_AE=+971501234567  (sales WhatsApp for that country)
 */

/**
 * Company details shown on the public site and in its structured data (JSON-LD).
 * Keep public/llms.txt, public/index.md and public/sitemap.xml in step with these.
 */
export const SITE = {
  name: "Skoolms",
  url: "https://skoolms.com",
  email: "hello@skoolms.com",
  /** Where the company is based. Add the city here, e.g. "Lahore". */
  locality: "",
  country: "Pakistan",
  countryCode: "PK",
  description:
    "School management software for Pakistan: fee invoices and bank challans, attendance, exams and results, staff records, and one-tap WhatsApp reminders to parents in their own language.",
  /** Public social/directory profile URLs (schema.org sameAs). Empty until they exist. */
  sameAs: [] as string[],
};

/**
 * Pricing: a one-time setup fee plus a monthly charge per enrolled student.
 * Prices are quoted per school, so both are null and the site shows the model
 * without numbers. TODO (owner): set them here if you decide to publish prices;
 * the pricing estimator then shows real totals.
 */
export const PRICING: { currency: string; setupFee: number | null; perStudentMonthly: number | null } = {
  currency: "PKR",
  setupFee: null,
  perStudentMonthly: null,
};

/**
 * Real customer quotes for the home page. Leave empty until you have written
 * permission to publish them: the section stays hidden while this is empty.
 * TODO (owner): add real testimonials.
 */
export const TESTIMONIALS: { quote: string; name: string; role: string; school: string; city: string }[] = [];

/** "Lahore, Pakistan", or just "Pakistan" while no city is set. */
export function siteLocation(): string {
  return [SITE.locality, SITE.country].filter(Boolean).join(", ");
}

export interface PublicMarket {
  code: string;
  name: string;
  currency: string;
  /** Sales/demo WhatsApp number in international format, or null if not set up yet. */
  salesPhone: string | null;
  /** Languages parent messages can be sent in (matches the backend country pack). */
  messageLanguages: string[];
}

// Next.js only inlines NEXT_PUBLIC_* vars written out literally, so no dynamic lookup.
const MARKETS: Record<string, PublicMarket> = {
  PK: {
    code: "PK",
    name: "Pakistan",
    currency: "PKR",
    salesPhone: process.env.NEXT_PUBLIC_SALES_PHONE_PK || "+92 315 2123010",
    messageLanguages: ["English", "Urdu", "Roman Urdu"],
  },
  AE: {
    code: "AE",
    name: "United Arab Emirates",
    currency: "AED",
    salesPhone: process.env.NEXT_PUBLIC_SALES_PHONE_AE || null,
    messageLanguages: ["English", "Arabic"],
  },
  SG: {
    code: "SG",
    name: "Singapore",
    currency: "SGD",
    salesPhone: process.env.NEXT_PUBLIC_SALES_PHONE_SG || null,
    messageLanguages: ["English"],
  },
};

const DEMO_MESSAGE = "Hello Skoolms Team, I would like to book a demo for our school.";

/** The country this deployment of the public site is aimed at. */
export function publicMarket(): PublicMarket {
  const code = (process.env.NEXT_PUBLIC_MARKET || "PK").toUpperCase();
  return MARKETS[code] ?? MARKETS.PK;
}

/** WhatsApp link for booking a demo, or null when this market has no sales number yet. */
export function demoWhatsAppLink(message: string = DEMO_MESSAGE): string | null {
  const phone = publicMarket().salesPhone;
  if (!phone) return null;
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** Where "Book a demo" buttons go: WhatsApp when a number exists, else the contact page. */
export function demoHref(message?: string): string {
  return demoWhatsAppLink(message) ?? "/contact";
}

/**
 * Demo-school logins for the login page. They are only shown (and pre-filled)
 * when NEXT_PUBLIC_SHOW_DEMO_LOGINS=true, e.g. on a separate demo deployment.
 * The super admin login is never shown: it controls every school's data.
 */
const DEMO_PASSWORD = "password123";
const DEMO_LOGINS: Record<string, string> = {
  admin: "admin@greenwood.com",
  teacher: "teacher@greenwood.com",
  student: "student@greenwood.com",
};

export function demoLoginFor(role: string): { email: string; password: string } | null {
  if (process.env.NEXT_PUBLIC_SHOW_DEMO_LOGINS !== "true") return null;
  const email = DEMO_LOGINS[role];
  return email ? { email, password: DEMO_PASSWORD } : null;
}
