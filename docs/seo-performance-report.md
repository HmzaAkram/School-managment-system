# SEO and performance report

Branch `seo-marketing-site`, 27 November 2026. The baseline and method are in [seo-performance-baseline.md](seo-performance-baseline.md).

Both runs used Lighthouse 12.8.2 on the same machine, against the built site served locally with the Hostinger `.htaccess` rules applied, including the new security headers. Mobile is simulated slow 4G with 4× CPU slowdown. This PC's CPU is slower than Lighthouse assumes (benchmark index 635), so absolute mobile numbers are pessimistic; the comparison between runs is fair.

## Before and after

| Page | Device | Perf before → after | A11y | Best practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|---|
| `/` | mobile | **55 → 86** | 94 → **100** | 96 → **100** | 92 → 92 | 3.5 → 3.0 s | 8,140 → **380 ms** |
| `/` | desktop | 64 → 93 | 94 → 100 | 96 → 100 | 92 → 92 | 0.8 → 0.7 s | 1,460 → 210 ms |
| `/about/` | mobile | 59 → **93** | 96 → 100 | 96 → 100 | 92 → 92 | 4.2 → 2.8 s | 1,640 → 180 ms |
| `/about/` | desktop | 74 → 100 | 95 → 100 | 96 → 100 | 92 → 92 | 0.9 → 0.6 s | 560 → 0 ms |
| `/contact/` | mobile | 73 → **94** | 95 → 100 | 96 → 100 | 92 → 92 | 3.8 → 2.8 s | 610 → 160 ms |
| `/contact/` | desktop | 99 → 100 | 95 → 100 | 96 → 100 | 92 → 92 | 1.0 → 0.7 s | 20 → 0 ms |

**New pages:**

| Page | Mobile perf | Desktop perf |
|---|---|---|
| `/features/` | 95 | 100 |
| `/pricing/` | 94 | 100 |
| `/faq/` | 91 | 100 |
| `/features/fee-management/` | 90 | 100 |
| `/blog/track-fee-defaulters-without-chasing-parents/` | 92 | 100 |
| `/school-management-software/lahore/` | 95 | 100 |

All of these score Accessibility 100 and Best practices 100. CLS is 0 everywhere. `/login/` mobile went 67 → 90, with no console errors under the new CSP.

## Against the targets

| Target | Result |
|---|---|
| Mobile Performance 90+ | Met on every inner page (90–95). **Home is 86.** |
| LCP < 2.5 s | Lighthouse's *simulated* mobile LCP is 2.8–3.0 s. The measured LCP in the same runs equals FCP (0.7–1.5 s). See the note below. |
| CLS < 0.1 | 0 everywhere |
| TBT (stand-in for INP) | 70–380 ms on mobile; was 8,140 ms on home |
| Accessibility 95+ | 100 on every public page |
| SEO 100 | **92**: only the `robots-txt` audit fails, because Lighthouse doesn't recognise the `Content-Signal:` line. Every other SEO audit passes. |

**Why simulated LCP is still above 2.5 s.** The text that is the LCP element needs nothing to load; the whole delay is "render delay". Lighthouse's simulation assumes every script requested before first paint competes for bandwidth on slow 4G. What remains is the Next.js/React runtime (about 160 KB of JavaScript) and 30 KB of CSS.

Inlining the CSS was tried (`experimental.inlineCss`) and rejected: each page's HTML grew from about 6 KB to 70 KB gzipped, with no LCP gain. Going lower would mean dropping React hydration on the public pages, a much bigger change.

## What changed for performance

- **3D hero:** three.js / react-three-fiber now loads only on screens 1024 px and wider, when the browser is idle, and not on Save-Data, 2G/3G or reduced-motion. Phones get a CSS backdrop.
- **Animation libraries:**
  - GSAP, ScrollTrigger and Lenis smooth scrolling were removed. The scroll animations are now CSS scroll-driven animations, so the content stays visible where they aren't supported.
  - framer-motion is no longer used on any public page.
- **Server components:** Hero, StatsBar, ProblemSolution, Features, DashboardPreview, HowItWorks, FinalCTA, Navbar, Footer and every new page are server components. They send no JavaScript of their own.
- **Prefetching:** header, footer and breadcrumb links no longer prefetch. Previously every page downloaded the home page's animation code in the background because of the logo link.
- **Fonts and dependencies:** the unused Google Fonts preconnects and the unused Sora 400 weight were removed. Fonts stay self-hosted by `next/font` with `display: swap`. Unused packages removed: `@vercel/analytics`, `gsap`, `lenis`.
- **Favicon:** missing favicon and apple-touch-icon files were added, which fixed the console 404s.

## SEO checks (`npm run check`, runs after every build)

The checks cover all 33 public pages, with 0 errors and 0 warnings:
- exactly one `h1` per page
- unique titles and descriptions within length limits
- canonical URL equals the page's own URL
- `og:title`, `og:image` and `twitter:card` present
- every JSON-LD block parses and has the fields its type needs: Organization, WebSite, SoftwareApplication, FAQPage, BreadcrumbList, Article
- all images have alt text
- no broken internal links or assets
- no `href="#"` and no vague link text
- no content that needs JavaScript to become visible
- every page is in the sitemap

The sitemap is generated from the built pages after each build.

## Not measured here

- The live site. Hostinger's bot protection returns 403 to automated Chrome. After deploying, run PageSpeed Insights from a browser: https://pagespeed.web.dev/?url=https://skoolms.com/
- The Google Rich Results Test, which needs a public URL. The JSON-LD is validated locally by `scripts/check-site.mjs`; run https://search.google.com/test/rich-results on `/faq/`, a blog post and the home page after deploying.
