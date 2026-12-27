import Script from 'next/script'
import { Montserrat, Electrolize } from 'next/font/google'
import { ConditionalLayout } from '../src/components/layout/ConditionalLayout'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-montserrat',
})

const electrolize = Electrolize({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-electrolize',
})
import RouteScrollToTop from '../src/components/RouteScrollToTop'
import { AnalyticsTracker } from '../src/components/analytics/AnalyticsTracker'
import { siteUrl } from '../src/data/agency'
import { buildSiteGraph } from '../src/lib/seo/schema'
import { getPillarServices, getServiceDisplayName, getSubServicesForPillar } from '../src/data/servicePages'
import '../src/index.css'

const siteDescription =
  'Frame Cipher is a Dhaka-based marketing, media, branding, website, software, and growth agency helping brands plan, build, launch, and optimize campaigns.'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Frame Cipher | 360 Marketing, Media & Technology Agency',
  },
  description: siteDescription,
  keywords: [
    '360 marketing agency in Bangladesh',
    'digital marketing agency in Dhaka',
    'social media marketing agency in Dhaka',
    'video production agency Bangladesh',
    'website development company Bangladesh',
    'software company Bangladesh',
    'branding agency Bangladesh',
    'e-commerce website development Bangladesh',
    'Facebook ads agency Bangladesh',
    'SEO agency Bangladesh',
  ],
  authors: [{ name: 'Frame Cipher' }],
  icons: {
    icon: '/logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Frame Cipher | 360 Marketing, Media & Technology Agency',
    description: siteDescription,
    siteName: 'Frame Cipher',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frame Cipher | 360 Marketing, Media & Technology Agency',
    description: siteDescription,
    images: ['/og-image.png'],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d0d11',
}

const siteGraph = JSON.stringify(buildSiteGraph())

const pillarNavServices = getPillarServices().map((pillar) => ({
  name: getServiceDisplayName(pillar),
  path: pillar.fullPath,
  subServices: getSubServicesForPillar(pillar.slug).map((service) => ({
    name: getServiceDisplayName(service),
    path: service.fullPath,
  })),
}))

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${electrolize.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteGraph.replace(/</g, '\\u003c') }}
        />
        {/* Google Analytics 4 (GA4) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-VCCWEYVH74"
        />
        <Script
          id="google-analytics-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500,
              });
              try {
                var saved = localStorage.getItem('fc_cookie_consent_v1');
                if (saved) {
                  var p = JSON.parse(saved);
                  gtag('consent', 'update', {
                    analytics_storage: p.analytics ? 'granted' : 'denied',
                    ad_storage: p.marketing ? 'granted' : 'denied',
                    ad_user_data: p.marketing ? 'granted' : 'denied',
                    ad_personalization: p.marketing ? 'granted' : 'denied',
                  });
                }
              } catch (e) {}
              gtag('js', new Date());
              gtag('config', 'G-VCCWEYVH74', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <AnalyticsTracker />
        <RouteScrollToTop />
        <ConditionalLayout pillarNavServices={pillarNavServices}>
          {children}
        </ConditionalLayout>
      </body>
    </html>
  )
}
