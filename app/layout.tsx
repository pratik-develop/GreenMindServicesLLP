import { Suspense } from 'react'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/LenisProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import RouteChangeTracker from '@/components/RouteChangeTracker'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import SkipLink from '@/components/SkipLink'
import MobileCtaBar from '@/components/MobileCtaBar'
import WhatsAppButton from '@/components/WhatsAppButton'
import ScrollToTop from '@/components/ScrollToTop'
import ThemeProvider from '@/components/ThemeProvider'
import ThemeToggle from '@/components/ThemeToggle'
import { SITE_INFO, SITE_URL } from '@/lib/site'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F3EC' },
    { media: '(prefers-color-scheme: dark)', color: '#152E1C' },
  ],
  colorScheme: 'light dark',
}

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.name} — Environmental & Compliance Consultants`,
    template: `%s — ${SITE_INFO.name}`,
  },
  description:
    'Preserve · Protect · Prosper — Environmental Impact Assessments, ESG Disclosure, and Environmental Compliance services for sustainable business growth across Northeast India.',
  keywords: [
    'environmental consulting',
    'ESG',
    'compliance',
    'sustainability',
    'GreenMind',
    'EIA',
    'BRSR',
    'Guwahati',
    'Assam',
  ],
  authors: [{ name: SITE_INFO.name }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.name,
  metadataBase: new URL(SITE_URL),

  icons: {
    icon: [
      { url: '/favicon.png?v=2', type: 'image/png', sizes: '256x256' },
      { url: '/favicon.ico', type: 'image/x-icon', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/logo-sm.png', type: 'image/png', sizes: '180x180' }],
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} — Environmental & Compliance Consultants`,
    description:
      'Preserve · Protect · Prosper — Environmental Impact Assessments, ESG Disclosure, and Environmental Compliance services.',
    images: [
      {
        url: '/api/og?title=GreenMind+Services+LLP&description=Environmental+%26+Compliance+Consultants',
        width: 1200,
        height: 630,
        alt: `${SITE_INFO.name} - ${SITE_INFO.tagline}`,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: SITE_INFO.name,
    description: `${SITE_INFO.tagline} — Environmental & Compliance Consultants`,
    images: ['/api/og?title=GreenMind+Services+LLP&description=Environmental+%26+Compliance+Consultants'],
    creator: '@greenmindllp',
  },

  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  category: 'business',
  classification: 'Environmental Consulting',
  referrer: 'origin-when-cross-origin',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${jost.variable}`}>
        <ThemeProvider>
          <SkipLink />
          <GoogleAnalytics />
          <Suspense fallback={null}>
            <RouteChangeTracker />
          </Suspense>
          <LenisProvider />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="min-h-screen scroll-mt-16 md:scroll-mt-20 focus:outline-none">
            {children}
          </main>
          <Footer />
          <MobileCtaBar />
          <WhatsAppButton />
          <ScrollToTop />
          <ThemeToggle />
          <SpeedInsights />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
