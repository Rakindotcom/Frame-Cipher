import { Suspense } from 'react'
import AdsCalculatorSuite from '@/components/calculators/AdsCalculatorSuite'
import { CALCULATOR_HUB_FAQS } from '@/data/calculators/calculatorHubFaqs'
import { buildCalculatorFaqJsonLd } from '@/lib/calculators/faqSchema'
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { siteUrl } from '@/data/agency'

export const metadata = {
  title: 'Ads Budget & ROAS Calculator | Paid Media Planning Suite',
  description:
    'Free advertising budget and ROAS calculator for Meta, Google Ads, TikTok, and ChatGPT. Model Quality Score, Break-Even ROAS, Video View Rates, and Target CPA.',
  keywords: [
    'ads calculator',
    'roas calculator',
    'break even roas calculator',
    'facebook ads budget calculator',
    'google ads budget calculator',
    'tiktok ads calculator',
    'chatgpt ads calculator',
    'target cpa calculator',
    'paid media planning tool',
    'frame cipher',
  ],
  alternates: {
    canonical: '/tools/ads-calculator',
  },
  openGraph: {
    title: 'Ads Budget & ROAS Calculator | Paid Media Planning Suite',
    description:
      'Model multi-channel advertising budgets, break-even unit economics, second-price auction mechanics, and video retention funnels with editable planning assumptions.',
    url: `${siteUrl}/tools/ads-calculator`,
    siteName: 'Frame Cipher',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ads Budget & ROAS Calculator | Frame Cipher',
    description:
      'Free advertising budget and ROAS calculator for Meta, Google, TikTok, and AI Search. Model unit economics and forecast media spend with editable industry planning assumptions.',
    images: ['/og-image.png'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Frame Cipher Paid Advertising Budget & ROAS Calculator',
  url: `${siteUrl}/tools/ads-calculator`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'All',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description:
    'Interactive advertising budget wizard, Break-Even ROAS calculator, and multi-channel performance forecasting suite for Meta, Google Ads, TikTok, and Conversational AI search.',
  featureList: [
    'Simple Ad Profit & ROAS Planner (4-input beginner mode)',
    'Meta Ads Budget & Unit-Margin ROAS Calculator',
    'Google Ads Search, PMax & Second-Price Auction Calculator',
    'TikTok Ads 6-Second Video Retention & Spark Ads Planner',
    'ChatGPT & AI Search Emerging Inventory Estimator',
    'Instant Break-Even ROAS & Max Allowable CPA Checkers',
    'Structured Visual Math Derivations & Metrics Encyclopedia',
  ],
}

export default function AdsCalculatorPage() {
  const faqSchema = buildCalculatorFaqJsonLd(CALCULATOR_HUB_FAQS)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Ads Budget & ROAS Calculator', url: '/tools/ads-calculator' },
        ]}
      />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#09090B] text-white font-mono text-sm">
            {/* The suite reads useSearchParams() and therefore streams in on the
                client. Without a server-rendered H1 here the prerendered HTML
                for this page had no heading at all. */}
            <h1 className="sr-only">Paid Advertising Budget &amp; ROAS Calculator Suite</h1>
            Initializing Frame Cipher Advertising Calculator Suite...
          </div>
        }
      >
        <AdsCalculatorSuite />
      </Suspense>
    </>
  )
}
