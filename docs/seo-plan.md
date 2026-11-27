# SEO, performance and marketing pages: plan

Branch: `seo-marketing-site` (first commit = the static-export setup that is already live).

## What the site is today

- **Frontend:** Next.js 16 App Router, React 19, Tailwind 4. Built with `output: 'export'` (static HTML in `frontend/out/`) and uploaded to Hostinger shared hosting (Apache/LiteSpeed, `.htaccess`). No Node server in production.
- **Backend:** Laravel 12 on `api.skoolms.com`. The marketing site does not call it.
- **Rendering:** every page is pre-rendered to HTML at build time. The marketing pages are client components, but their text is still in the HTML. Problems:
  - The Features section, About and Contact use `framer-motion` with `initial={{ opacity: 0 }}`, so that content is **invisible without JavaScript**.
  - The stats count up from 0, so the HTML shows "0".
- **Public pages:**
  - Home, About, Contact, Terms and Privacy are real.
  - `/classes` and `/events` are leftover single-school template pages ("Grade 10-A Pre-Medical", "Annual Sports Day") with nothing to do with the product.
- **Made-up content now live:**
  - About shows a "team" of six people with invented names.
  - FinalCTA says "Used in 20+ Countries" and "99.9% Uptime".
  - ProblemSolution says "30+ wasted admin hours weekly" and "100% Audit Precision".
  - About's values say "99.9% uptime" and "enterprise-grade security".
  - The hero says "50/50 Revenue Share", but the business model is a one-time setup fee plus a monthly per-student charge.
- **Missing:** favicon and logo files (the layout links to files that don't exist), share image, 404 page, feature pages, pricing, FAQ, blog.
- **Navigation:** header links are `#hash` anchors that only work on the home page. The footer links "Careers" and "Press" go to `#`.
- **Performance:**
  - The home page loads three.js, @react-three/fiber and drei for the hero animation on every device, including phones.
  - It also loads Lenis smooth scrolling, GSAP and framer-motion.
  - GSAP and the Navbar's ScrollTrigger load on every page.
  - The layout preconnects to Google Fonts, which is never used (`next/font` self-hosts).

## Modules verified in the code (`backend/routes/api.php`)

Only these get feature pages:

| Feature page | Evidence |
|---|---|
| Student records | `admin/students` CRUD, promote, diaries |
| Attendance | student + teacher attendance, unmarked list, attendance report (present/absent/late) |
| Fee management | fee structures, invoice generation, payments incl. partial, fee report, 3-fold bank challan print (parent portal), school expenses |
| Exams and results | exams, exam schedules (date sheets), marks entry, mark sheets, results report |
| Timetable | `admin/timetable`, student timetable |
| WhatsApp parent alerts | `admin/parent-alerts` defaulters and absentees, message log, English/Urdu/Roman Urdu |
| Parent and student portal | `role:student,parent`: attendance, marks, invoices, diaries (acknowledge), assignments (submit), leave requests, announcements |
| Teacher portal | assignments + grading, attendance, marks, diaries, student reviews, performance |
| Reports | attendance, fees, results, summary |
| AI assistant | `ai-assistant/chat` (Google Gemini), answers from the school's own records |

Not claimed: discounts and fines (the fields exist but are always 0), bulk import, offline mode, an Urdu interface (only parent messages are in Urdu), and payment gateways.

## Changes, in order

1. **Baseline.** Lighthouse on the live site, mobile and desktop → `docs/seo-performance-baseline.md`.
2. **Foundation (no visible change):**
   - `lib/seo.ts`: per-page metadata with canonical, Open Graph and Twitter.
   - JSON-LD and breadcrumb components.
   - Content data files for features, FAQs, audiences, cities and blog posts.
   - A generated share image, favicon and apple icon.
   - GA4 and Search Console verification from environment variables.
3. **Shared chrome:**
   - The Navbar gets real page links and loses GSAP (a CSS scroll bar instead) and the JS-only mobile menu (a `<details>` menu works without JS).
   - The Footer gets full link columns.
   - Contrast and focus styles are fixed.
4. **Home:**
   - Remove the false claims and change the revenue-share line to the real pricing model.
   - Features become a server component that is visible without JS and links to the feature pages.
   - Stats are rendered as their final numbers.
   - Add an audience section, a FAQ preview and a social-proof slot that stays hidden until real testimonials exist.
   - The 3D hero loads only on desktop with a fast connection and motion allowed. Phones get a light CSS backdrop.
   - Lenis is turned off on touch devices and for reduced motion.
5. **New pages** (server components, no animation libraries):
   - `/features/` and 10 feature pages
   - `/pricing/` with an estimator
   - `/faq/`
   - `/blog/` and 3 articles
   - `/for/school-owners|principals|teachers|parents/`
   - `/school-management-software/` (Pakistan hub) and city pages
   - a 404 page and an error page
6. **Rebuilt pages:**
   - `/about/`: honest content. The invented team is removed; a founder section appears once real details are added.
   - `/contact/`: the demo form with validation, a honeypot, a time trap, a thank-you state and the WhatsApp button.
   - Legal pages: student-data section and a lawyer-review marker.
7. **Redirects:** `/classes/` → `/features/` and `/events/` → `/features/`, both 301 in `.htaccess`.
8. **Hosting:**
   - `.htaccess`: www → non-www redirect, security headers (HSTS, nosniff, Referrer-Policy, frame protection, CSP), compression.
   - Sitemap generated from the built pages after each build.
   - A deploy script that builds, uploads over SSH and unzips.
9. **Checks:**
   - `scripts/check-site.mjs` runs over the built HTML and checks: one `h1`, title and description length and uniqueness, canonical, JSON-LD parses and has the required fields, image alt text, internal links resolve, every page is in the sitemap.
   - Lighthouse again → `docs/seo-performance-report.md`.

## City pages

Each city page has to be about that city, not a copy with the name swapped:
- its exam board
- the provincial regulator (DIRPIS, PEIRA, PSRA, Punjab)
- languages parents speak
- known local disruptions (smog in Lahore, monsoon rain in Karachi, heat in Multan)

**Faisalabad is skipped.** I could not find anything verified to say about it that isn't already on the Lahore or Rawalpindi page, and a near-duplicate page would hurt more than help.

## Risks

- **CSP.** The static export needs inline scripts, so `script-src` has to allow `'unsafe-inline'`. `connect-src` allows only the site itself, `api.skoolms.com` and the GA4 endpoints. Everything is tested locally under the same CSP before deploying. If a dashboard breaks, the CSP can be removed from `.htaccess` in one line.
- **Navbar rewrite.** The Navbar is shared by every public page; the logged-in app has its own header and is not touched.
- **Content-Signal in robots.txt.** Lighthouse's robots.txt validator may flag `Content-Signal` as an unknown directive. This is checked against the baseline.
- **Login and dashboards are not changed,** apart from inheriting the new security headers.
- **Contact form.** There is still no backend endpoint for it. It hands the enquiry to WhatsApp, or to email when no number is set. Saving leads to the database would need a migration, so it is left as a next step.
