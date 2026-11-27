/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build plain HTML/JS into `out/` for Hostinger shared hosting (no Node.js).
  // trailingSlash makes /login -> login/index.html, which Apache serves directly.
  output: 'export',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // No image-optimisation server on static hosting.
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // `optimizeCss` used to be set here, but it needs the `critters` package,
    // which was never installed, so it did nothing. `inlineCss` was tried and
    // rejected: it grew each page's HTML from ~6 KB to ~70 KB gzipped (the CSS
    // is repeated in the page data) with no gain in Lighthouse LCP.
    scrollRestoration: true,
  },
}

export default nextConfig
