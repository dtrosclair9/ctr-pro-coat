import type { Metadata, Viewport } from 'next'
import { Libre_Franklin, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { site } from '@/config/site'
import { ogImage } from '@/lib/schema'
import { servicePages } from '@/lib/content'

const callFirstPaths = servicePages.filter((page) => page.ctaMode === 'call-first').map((page) => `/services/${page.slug}`)

const display = Libre_Franklin({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display', display: 'swap' })
const body = Source_Sans_3({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-body', display: 'swap' })

export const viewport: Viewport = { themeColor: '#111111' }

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Ceramic Coating & Window Tinting in Lockport, LA | CTR Pro Coat',
    template: '%s | CTR Pro Coat',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: 'website', locale: 'en_US', url: site.url, siteName: site.name, images: [ogImage] },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  formatDetection: { telephone: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header callFirstPaths={callFirstPaths} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
