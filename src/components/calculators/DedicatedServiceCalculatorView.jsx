'use client'

import Link from 'next/link'
import GoogleAdsCalculator from './GoogleAdsCalculator'
import MetaAdsCalculator from './MetaAdsCalculator'
import TikTokAdsCalculator from './TikTokAdsCalculator'
import OpenAiAdsCalculator from './OpenAiAdsCalculator'
import GenericPlatformCalculator from './GenericPlatformCalculator'
import MathEquationCard from './MathEquationCard'
import CalculatorFaqSection from './CalculatorFaqSection'
import QuickCalculatorBar from './QuickCalculatorBar'
import PosterButton from '@/components/home/PosterButton'
import {
  ArrowRight,
  ChevronRight,
  BookOpen,
} from 'lucide-react'

const DIRECTORY_LINKS = [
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

export default function DedicatedServiceCalculatorView({ config }) {
  if (!config) return null

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#09090B] text-white">
      {/* Clean Two-Tone Hero */}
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
              <span className="font-semibold text-purple-400">{config.shortTitle}</span>
            </nav>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-white">{config.title}</span>
              <span className="block text-purple-600">Built for clear decisions.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              {config.description}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <PosterButton href="#simulator" variant="primary" className="h-[52px]">
                Start Calculating
              </PosterButton>
              <PosterButton href={config.serviceSlug} variant="outline" className="h-[52px]">
                View {config.shortTitle} Service
              </PosterButton>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 py-12 md:px-8 md:py-20">
        {/* 1. Interactive Simulator Engine */}
        <section id="simulator" className="scroll-mt-24 space-y-6">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              {config.headline}
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Enter your target sales, cost, and click estimates to see your required ad budget,
              expected profit, and ROAS — with plain-English help icons beside key terms.
            </p>
          </div>

          {config.slug === 'google-ads' && <GoogleAdsCalculator />}
          {config.slug === 'meta-ads' && <MetaAdsCalculator />}
          {config.slug === 'tiktok-ads' && <TikTokAdsCalculator />}
          {config.slug === 'chatgpt-ads' && <OpenAiAdsCalculator />}
          {!['google-ads', 'meta-ads', 'tiktok-ads', 'chatgpt-ads'].includes(config.slug) && (
            <GenericPlatformCalculator config={config} />
          )}
        </section>

        {/* 2. Quick Ad Math Checkers */}
        <section className="scroll-mt-24">
          <QuickCalculatorBar />
        </section>

        {/* 3. Formulas Breakdown */}
        <section id="divided-equations" className="scroll-mt-24 space-y-6">
          <div className="max-w-3xl border-b border-white/[0.08] pb-5">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              How {config.shortTitle} Math Works
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Clear step-by-step formulas behind every number in this calculator.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {config.equations.map((eq, i) => (
              <MathEquationCard key={i} equation={eq} />
            ))}
          </div>
        </section>

        {/* 4. Plain-Language Glossary */}
        <section id="terms-glossary" className="scroll-mt-24 space-y-6">
          <div className="max-w-3xl border-b border-white/[0.08] pb-5">
            <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
              Key {config.shortTitle} Terms Explained
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
              Essential ad metrics decoded in simple language for founders and marketing teams.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {config.terms.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/40"
              >
                <div className="flex items-center justify-between">
                  <BookOpen className="h-5 w-5 text-purple-600" strokeWidth={1.75} />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-medium text-white">
                  {item.term}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. FAQs */}
        <div className="scroll-mt-24">
          <CalculatorFaqSection
            faqs={config.faqs}
            title={`${config.shortTitle} Bidding & Calculation FAQs`}
            includeSchema={false}
          />
        </div>

        {/* 6. Service CTA */}
        <section id="service-execution" className="scroll-mt-24">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 md:p-14">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
                  Need Help Scaling Your {config.shortTitle} Campaigns?
                </h2>
                <p className="text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
                  Frame Cipher handles campaign setup, creative testing, landing pages, and clear
                  weekly profit reporting so you never guess where your ad budget went.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <PosterButton href={config.serviceSlug} variant="primary" className="h-[52px]">
                  Explore {config.shortTitle}
                </PosterButton>
                <PosterButton href="/contact" variant="outline" className="h-[52px]">
                  Free Media Audit
                </PosterButton>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Directory Switcher */}
        <section className="border-t border-white/[0.08] pt-10">
          <p className="mb-4 text-center text-xs font-medium text-zinc-400">
            Explore all advertising calculators
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {DIRECTORY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-full border px-4 text-xs font-medium transition-colors duration-200 ${
                  item.href.endsWith(`/${config.slug}`)
                    ? 'border-purple-600 bg-purple-600/15 text-white'
                    : 'border-white/[0.08] bg-[#121214] text-zinc-300 hover:border-white/[0.2] hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.href.endsWith(`/${config.slug}`) && <ArrowRight className="h-3 w-3 text-purple-600" />}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
