'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Search,
  Video,
  Bot,
  TrendingUp,
  ChevronRight,
  Calculator,
  ArrowRight,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'
import SimpleAdsPlanner from './SimpleAdsPlanner'
import QuickCalculatorBar from './QuickCalculatorBar'
import MetaAdsCalculator from './MetaAdsCalculator'
import GoogleAdsCalculator from './GoogleAdsCalculator'
import TikTokAdsCalculator from './TikTokAdsCalculator'
import OpenAiAdsCalculator from './OpenAiAdsCalculator'
import AdsFormulasBreakdown from './AdsFormulasBreakdown'
import AdsMetricsHandbook from './AdsMetricsHandbook'
import CalculatorFaqSection from './CalculatorFaqSection'
import CalculatorServiceBridge from './CalculatorServiceBridge'
import { CALCULATOR_HUB_FAQS } from '@/data/calculators/calculatorHubFaqs'

const PLATFORMS = [
  {
    id: 'simple',
    name: 'Simple Planner',
    subtitle: 'Best for Beginners',
    icon: Calculator,
    description: 'Enter 4 simple numbers for an instant ROAS, break-even, and contribution verdict.',
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    subtitle: 'Facebook & Instagram',
    icon: TrendingUp,
    description: 'Model impression CPMs, link CTRs, frequency, and unit-margin ROAS.',
  },
  {
    id: 'google',
    name: 'Google Ads',
    subtitle: 'Search, PMax & Shopping',
    icon: Search,
    description: 'Model Search, Shopping & PMax budgets, second-price auction CPC, and Impression Share.',
  },
  {
    id: 'tiktok',
    name: 'TikTok Ads',
    subtitle: 'For You Feed & Spark Ads',
    icon: Video,
    description: 'Calculate 6-second video retention (VVR), Spark engagement, and conversion CPA.',
  },
  {
    id: 'openai',
    name: 'ChatGPT & AI Search',
    subtitle: 'Emerging Inventory',
    icon: Bot,
    description: 'Model emerging AI search citations and product cards with editable pilot assumptions.',
  },
]

const SECTION_NAV = [
  { href: '#platform-calculators', label: 'Calculators' },
  { href: '#quick-math', label: 'Quick Math' },
  { href: '#mathematical-derivations', label: 'Equations' },
  { href: '#metrics-encyclopedia', label: 'Metrics Guide' },
  { href: '#calculator-faqs', label: 'FAQs' },
  { href: '#related-services', label: 'Services' },
]

const ALL_PLATFORM_LINKS = [
  { href: '/calculators/google-ads', label: 'Google Ads' },
  { href: '/calculators/meta-ads', label: 'Meta Ads' },
  { href: '/calculators/tiktok-ads', label: 'TikTok Ads' },
  { href: '/calculators/linkedin-ads', label: 'LinkedIn Ads' },
  { href: '/calculators/amazon-ads', label: 'Amazon Ads' },
  { href: '/calculators/chatgpt-ads', label: 'ChatGPT Ads' },
  { href: '/calculators/microsoft-ads', label: 'Microsoft Ads' },
  { href: '/calculators/pinterest-ads', label: 'Pinterest Ads' },
  { href: '/calculators/remarketing', label: 'Remarketing' },
  { href: '/calculators/lead-generation-ads', label: 'Lead Gen Ads' },
]

export default function AdsCalculatorSuite() {
  const searchParams = useSearchParams()
  const initialPlatform = searchParams.get('platform') || 'simple'
  const [activePlatform, setActivePlatform] = useState(
    PLATFORMS.some((p) => p.id === initialPlatform) ? initialPlatform : 'simple'
  )

  useEffect(() => {
    const p = searchParams.get('platform')
    if (p && PLATFORMS.some((item) => item.id === p)) {
      setActivePlatform(p)
    }
  }, [searchParams])

  const activePlatformMeta =
    PLATFORMS.find((p) => p.id === activePlatform) ?? PLATFORMS[0]

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#09090B] text-white">
      {/* Clean Two-Tone Hero (DESIGN-SYSTEM.md v3.0.0) */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 pb-14 pt-28 sm:px-6 md:px-8 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 border-b border-white/10 pb-5">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400"
            >
              <Link href="/" className="transition-colors duration-200 hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600" />
              <Link href="/calculators" className="transition-colors duration-200 hover:text-white">
                Calculators
              </Link>
              <ChevronRight className="h-3 w-3 text-zinc-600" />
              <span className="font-semibold text-purple-400">All-in-One Engine</span>
            </nav>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              <span className="block text-white">Paid Advertising Budget</span>
              <span className="block text-purple-600">&amp; ROAS Calculator Suite.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-white/90 md:text-lg">
              Start in <strong className="font-medium text-white">Simple Planner</strong> for quick
              plain-English profit checks, or switch to a full platform engine for Meta, Google,
              TikTok, and ChatGPT Ads forecasting.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <PosterButton href="#platform-calculators" variant="primary" className="h-[52px]">
                Open Calculator Suite
              </PosterButton>
              <PosterButton href="/calculators" variant="outline" className="h-[52px]">
                Browse All 10 Platforms
              </PosterButton>
            </div>
          </div>

          {/* Quick Section Jump Bar */}
          <nav
            aria-label="Page sections"
            className="mt-10 flex items-center gap-2 overflow-x-auto border-t border-white/[0.08] pt-6 no-scrollbar"
          >
            {SECTION_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[40px] shrink-0 items-center rounded-full border border-white/[0.08] bg-[#121214] px-4 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-purple-600/60 hover:bg-[#18181B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Main Suite Container */}
      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 py-12 md:space-y-20 md:px-8 md:py-20">
        {/* SECTION 1: Platform Switcher & Active Calculator */}
        <section id="platform-calculators" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
                Choose Your Calculator Mode
              </h2>
              <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
                Pick the beginner-friendly planner or switch into a platform-specific forecasting engine.
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-white/[0.1] bg-[#121214] px-4 py-1.5 text-xs font-medium text-zinc-300">
              Active: <strong className="ml-1.5 font-semibold text-white">{activePlatformMeta.name}</strong>
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Calculator platform modes"
            className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon
              const isActive = activePlatform === platform.id
              return (
                <button
                  key={platform.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePlatform(platform.id)}
                  className={`group flex min-h-[44px] flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                    isActive
                      ? 'border-purple-600 bg-purple-600/10'
                      : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.2] hover:bg-[#18181B]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Icon className="h-6 w-6 text-purple-600" strokeWidth={1.75} />
                      {isActive && (
                        <span className="rounded-full bg-purple-600 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-medium leading-snug tracking-tight text-white">
                      {platform.name}
                    </h3>
                    <span className="mt-0.5 block text-xs font-medium text-zinc-400">{platform.subtitle}</span>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {platform.description}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-zinc-300 group-hover:text-white">
                    <span>{isActive ? 'Viewing engine' : 'Switch mode'}</span>
                    {!isActive && <ArrowRight className="h-3.5 w-3.5 text-purple-600" />}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="w-full min-w-0 pt-2">
            {activePlatform === 'simple' && <SimpleAdsPlanner />}
            {activePlatform === 'meta' && <MetaAdsCalculator />}
            {activePlatform === 'google' && <GoogleAdsCalculator />}
            {activePlatform === 'tiktok' && <TikTokAdsCalculator />}
            {activePlatform === 'openai' && <OpenAiAdsCalculator />}
          </div>
        </section>

        {/* SECTION 2: Quick Ad Math */}
        <section id="quick-math" className="scroll-mt-24">
          <QuickCalculatorBar />
        </section>

        {/* SECTION 3: Mathematical Derivations */}
        <section className="scroll-mt-24">
          <AdsFormulasBreakdown />
        </section>

        {/* SECTION 4: Metrics Handbook */}
        <section className="scroll-mt-24">
          <AdsMetricsHandbook />
        </section>

        {/* SECTION 5: Calculator Field FAQs */}
        <section id="calculator-faqs" className="scroll-mt-24">
          <CalculatorFaqSection
            faqs={CALCULATOR_HUB_FAQS}
            title="Advertising Calculator & Formula FAQs"
            includeSchema={false}
          />
        </section>

        {/* SECTION 6: Related Services */}
        <section id="related-services" className="scroll-mt-24">
          <CalculatorServiceBridge />
        </section>

        {/* SECTION 7: Dedicated 10-Platform Directory */}
        <section className="border-t border-white/[0.08] pt-10">
          <p className="mb-4 text-center text-xs font-medium text-zinc-400">
            Open a dedicated platform calculator
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {ALL_PLATFORM_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#121214] px-4 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-purple-600/60 hover:bg-[#18181B] hover:text-white"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3 w-3 text-purple-600" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
