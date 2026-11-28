import type { Metadata, Viewport } from 'next'
import { Sora, DM_Sans } from 'next/font/google'
import Analytics from '@/components/Analytics'
import './globals.css'

// next/font downloads these at build time and serves them from our own domain
// (no request to Google Fonts), subset to Latin, with font-display: swap.
const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
  preload: true,
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: true,
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF8F5',
}

// Search Console: set NEXT_PUBLIC_GSC_VERIFICATION to the "content" value of
// Google's HTML-tag verification method. Nothing is output while it's unset.
const gsc = process.env.NEXT_PUBLIC_GSC_VERIFICATION

export const metadata: Metadata = {
  metadataBase: new URL('https://skoolms.com'),
  // './' resolves to each page's own URL, so every page gets its own canonical.
  // Public pages set theirs explicitly through lib/seo.ts.
  alternates: { canonical: './' },
  title: 'Skoolms — School Management System',
  description: 'School management that works on WhatsApp. Manage students, fees, attendance, staff and results in one place, and remind parents in one tap.',
  applicationName: 'Skoolms',
  ...(gsc ? { verification: { google: gsc } } : {}),
  // Favicon: app/icon.svg. Apple touch icon and share image are plain PNGs in
  // public/ (generated files without an extension get the wrong content type on Apache).
  icons: { apple: '/apple-touch-icon.png' },
  openGraph: { images: ['/og-image.png'] },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
