import Link from 'next/link'
import { ALL_ADS_CALCULATORS } from '@/data/calculators/allAdsCalculatorsConfig'
import { CALCULATOR_HUB_FAQS } from '@/data/calculators/calculatorHubFaqs'
import { buildCalculatorFaqJsonLd } from '@/lib/calculators/faqSchema'
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import SimpleAdsPlanner from '@/components/calculators/SimpleAdsPlanner'
import QuickCalculatorBar from '@/components/calculators/QuickCalculatorBar'
import CalculatorFaqSection from '@/components/calculators/CalculatorFaqSection'
import CalculatorServiceBridge from '@/components/calculators/CalculatorServiceBridge'
import PosterButton from '@/components/home/PosterButton'
import { siteUrl } from '@/data/agency'
import {
  ArrowRight,
  ChevronRight,
  Check,
  Calculator,
  BookOpen,
} from 'lucide-react'

export const metadata = {
  title: 'All Advertising Calculators | Free Media Planning Tools',
  description:
    'Easy-to-use advertising budget, profit, and ROAS calculators for Google Ads, Meta, TikTok, LinkedIn B2B, Amazon ACoS/TACoS, ChatGPT, Microsoft Ads, Pinterest, and Remarketing.',
  alternates: {
    canonical: '/calculators',
  },
  openGraph: {
    title: 'All Advertising Calculators | Media Science Suite',
    description:
      'Simple profit & ROAS planners plus advanced platform simulators with plain-English explanations and downloadable PDF reports.',
    url: `${siteUrl}/calculators`,
    siteName: 'Frame Cipher',
    type: 'website',
    images: ['/og-image.png'],
  },
}

const BEGINNER_CHEAT_SHEET = [
  {
    term: 'ROAS',
    meaning: 'Sales earned per 1 taka/dollar spent on ads.',
    example: '3.0x = Spend ৳100 → Earn ৳300 in sales.',
  },
  {
    term: 'CPC',
    meaning: 'Price you pay for each click on your ad.',
    example: 'Spend ৳100 and get 10 clicks → ৳10 CPC.',
  },
  {
    term: 'CPA',
    meaning: 'Ad cost required to win 1 order or lead.',
    example: 'Spend ৳1,000 and get 5 orders → ৳200 CPA.',
  },
  {
    term: 'Break-Even ROAS',
    meaning: 'Minimum ROAS so you do not lose money.',
    example: '40% profit margin → 2.5x break-even ROAS.',
  },
]

export default function CalculatorsIndexPage() {
  const faqSchema = buildCalculatorFaqJsonLd(CALCULATOR_HUB_FAQS)

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#09090B] text-white">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Calculators', url: '/calculators' },
        ]}
      />

      {/* Clean Two-Tone Hero (DESIGN-SYSTEM.md v3.0.0) */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 border-b border-white/10 pb-5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400"
            >
              <Link href="/" className="transition-colors duration-200 hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600" />
              <span className="font-semibold text-purple-400">Ads Calculators</span>
            </nav>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              <span className="block text-white">Advertising Budget &amp; ROAS</span>
              <span className="block text-purple-600">Calculators made simple.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Plan your ad spend, check if your campaign will be profitable, and understand ROAS,
              CPC, and CPA in plain English — no marketing degree required.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <PosterButton href="#simple-planner" variant="primary" className="h-[52px]">
                Try Simple Planner
              </PosterButton>
              <PosterButton href="/tools/ads-calculator" variant="outline" className="h-[52px]">
                All-in-One Platform Suite
              </PosterButton>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 py-12 md:px-8 md:py-20">
        {/* 1. Beginner-Friendly Simple Planner */}
        <section id="simple-planner" className="scroll-mt-24">
          <SimpleAdsPlanner />
        </section>

        {/* 2. Plain-English Cheat Sheet */}
        <section className="space-y-6">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Four Ad Terms in Plain English
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Quickly understand the exact numbers that decide whether your ads make or lose money.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BEGINNER_CHEAT_SHEET.map((item, idx) => (
              <div
                key={item.term}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-5"
              >
                <div className="flex items-center justify-between">
                  <BookOpen className="h-5 w-5 text-purple-600" strokeWidth={1.75} />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">0{idx + 1}</span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-medium text-white">{item.term}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{item.meaning}</p>
                <p className="mt-3 rounded-lg border border-white/[0.06] bg-[#18181B] px-3 py-2 text-xs text-zinc-400">
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Instant Micro-Calculators */}
        <section>
          <QuickCalculatorBar />
        </section>

        {/* 4. 10 Specialized Platform Calculators */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Choose Your Advertising Platform
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Need platform-specific planning? Open a dedicated simulator for Meta, Google, TikTok,
              LinkedIn, Amazon, ChatGPT, and more.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_ADS_CALCULATORS.map((calc, idx) => (
              <div
                key={calc.slug}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/50 hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Calculator className="h-6 w-6 text-purple-600" strokeWidth={1.75} />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                    {calc.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {calc.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                    {calc.equations.slice(0, 2).map((eq, eIdx) => (
                      <li key={eIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                        />
                        <span>{eq.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <Link
                    href={`/calculators/${calc.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <span>Open Calculator</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href={calc.serviceSlug}
                    className="text-xs font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
                  >
                    Service &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Calculator Field FAQs */}
        <section className="scroll-mt-24">
          <CalculatorFaqSection
            faqs={CALCULATOR_HUB_FAQS}
            title="Advertising Calculator & Formula FAQs"
            includeSchema={false}
          />
        </section>

        {/* 6. Agency Service Bridge */}
        <section>
          <CalculatorServiceBridge />
        </section>
      </div>
    </main>
  )
}
