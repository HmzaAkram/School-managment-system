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
    optimizeCss: true,
    scrollRestoration: true,
  },
}

export default nextConfig
