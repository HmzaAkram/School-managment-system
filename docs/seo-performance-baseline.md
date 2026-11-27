# SEO and performance baseline

Measured 27 November 2026, before the `seo-marketing-site` changes.

## How it was measured

- **Tool:** Lighthouse 12.8.2 (CLI), headless Chrome. Mobile uses the default simulated slow 4G plus 4× CPU slowdown; desktop uses `--preset=desktop`.
- **Site:** the exact build that is live on skoolms.com (commit `015099a`, the same files as the deployed zip), served locally by `frontend/scripts/serve-out.mjs`, which behaves like the Hostinger `.htaccess`.
- **Why not the live URL:**
  - Hostinger's bot protection returns **403** to automated Chrome, so Lighthouse can't load skoolms.com from this machine.
  - The keyless PageSpeed Insights API was over its daily quota.
  - The same files are being measured, and simulated throttling models the network, so the scores are comparable. Run PageSpeed Insights in a browser after deploying for a real-network check.
- **Caveat:** this PC's CPU benchmark index is 635, below the ~1000 Lighthouse expects, so absolute mobile scores (TBT especially) are pessimistic. The before/after comparison uses the same machine.

## Scores

| Page | Device | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | **55** | 94 | 96 | 92 | 1.3 s | 3.5 s | 8,140 ms | 0 | 6.3 s |
| `/` | desktop | 64 | 94 | 96 | 92 | 0.6 s | 0.8 s | 1,460 ms | 0 | 2.6 s |
| `/about/` | mobile | 59 | 96 | 96 | 92 | 1.1 s | 4.2 s | 1,640 ms | 0 | 2.7 s |
| `/about/` | desktop | 74 | 95 | 96 | 92 | 0.5 s | 0.9 s | 560 ms | 0 | 1.5 s |
| `/contact/` | mobile | 73 | 95 | 96 | 92 | 1.1 s | 3.8 s | 610 ms | 0 | 2.1 s |
| `/contact/` | desktop | 99 | 95 | 96 | 92 | 0.3 s | 1.0 s | 20 ms | 0 | 0.7 s |

## What is failing

**Performance (home, mobile)**
- 8.8 s of JavaScript execution: 19.3 s of main-thread work in total. The two largest chunks are three.js plus @react-three/fiber/drei for the 3D hero (about 4.3 s) and React plus framer-motion (about 5.1 s).
- 168 KiB of unused JavaScript; 617 KiB total page weight.
- 250 ms of render-blocking CSS.

**SEO (92 on every page)**
- `robots-txt`: Lighthouse doesn't recognise the `Content-Signal:` line added for AI agents and reports robots.txt as invalid. Google ignores unknown lines, so this doesn't affect crawling.

**Accessibility**
- `color-contrast`:
  - Gold label text `#C4993C` on cream is 2.5:1.
  - Muted text `#8C847B` is 3.6:1.
  - Footer text `#706B62` on dark is 3.1:1.
  - Small labels in the dashboard mock-up fail too.
- `heading-order`: the footer uses `h4` straight after `h2`/`h3` sections.

**Best practices**
- `errors-in-console`: 404s for `/icon.svg` and `/icon-light-32x32.png`. The favicon files don't exist.

## Other problems found by reading the HTML (not scored by Lighthouse)

- **Headers don't work:** the `Link` header on the live server is sent with literal backslashes (`rel=\"describedby\"`), so it is malformed.
- **Googlebot gets 403:** a request with a Googlebot user agent from this machine gets **403** from Hostinger. That is probably Hostinger blocking a fake Googlebot (not from a Google IP), but it must be confirmed in Search Console's URL Inspection → Live test.
- **No share image** (Open Graph / Twitter), and no structured data beyond the home page.
- **Hidden without JavaScript:** About, Contact and the home Features section start at `opacity: 0` until framer-motion runs.
- **Broken navigation:** header links are `#hash` anchors that do nothing on inner pages. "Careers", "Press" and every "Learn more" link point to `#`.
- **Thin pages:** `/classes/` and `/events/` are template pages about a single school, unrelated to the product.
- **Invented claims:**
  - About shows six invented team members.
  - "Used in 20+ Countries", "99.9% Uptime", "30+ wasted admin hours weekly", "100% Audit Precision".
  - "50/50 Revenue Share Model", which contradicts the real pricing model.
