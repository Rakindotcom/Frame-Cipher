'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  ArrowRight,
  UserCheck,
  BarChart3,
  Search,
  Check,
} from 'lucide-react'
import PosterButton from '../home/PosterButton'
import AnimatedCounter from '../home/AnimatedCounter'
import { TypeMarquee } from '../Kinetic'

const inlineLink =
  'text-white underline underline-offset-4 decoration-white/30 hover:decoration-purple-500 hover:text-purple-400 transition-colors duration-200 font-medium'

const caseStudyMarqueeItems = [
  'Meta Ads Scale',
  'Search Growth & SEO',
  '14M+ Ad Impressions',
  'High-Converting Websites',
  '7.2M+ Facebook Views',
  '350K+ First Short Views',
  'Audience Retention Systems',
  'Multi-Channel Growth OS',
]

const heroStats = [
  { value: '14M+', label: 'Impressions' },
  { value: '5.5M+', label: 'People Reached' },
  { value: '7.2M+', label: 'Video Views' },
  { value: '91%', label: 'Top-10 SEO' },
]

const proofTabs = [
  {
    id: 'personal-brand',
    label: 'Personal Brand',
    icon: UserCheck,
    client: 'Dr. Ferdoush Saleheen',
    subline: 'YouTube Studio & Facebook Reels verified performance',
    href: '/case-studies/dr-ferdoush-saleheen',
    ctaLabel: 'Read Dr. Ferdoush Saleheen Case Study',
    images: [
      {
        src: '/images/case-studies/ferdoush-saleheen/proof-youtube-analytics.webp',
        alt: 'YouTube Studio 28-day channel analytics showing 108.9K views and 15.3K watch hours',
      },
      {
        src: '/images/case-studies/ferdoush-saleheen/proof-1m-views.webp',
        alt: 'Facebook Reels breakout video crossing 1M views',
      },
    ],
    highlights: [
      'YouTube Studio: 108.9K Views/Mo · >999% Watch Hours (+1.2K subs in 28d)',
      'Facebook Reels: 7.2M+ Organic Views with 1M+ breakout episodes',
    ],
  },
  {
    id: 'paid-ads',
    label: 'Paid Ads',
    icon: BarChart3,
    client: '7 Managed Meta Ads Accounts',
    subline: 'First-party Meta Ads Manager lifetime reporting across 334 campaigns',
    href: '/case-studies/facebook-instagram-ads-portfolio',
    ctaLabel: 'Explore Meta Ads Portfolio Case Study',
    images: [
      {
        src: '/images/growth-work/paid-ads/sumons-aroma.webp',
        alt: "Sumon's Aroma Meta Ads Manager results below $0.10 per conversation",
      },
      {
        src: '/images/growth-work/paid-ads/ruposhi-mart.webp',
        alt: 'Ruposhi Mart 138 campaigns generating 7.28M impressions',
      },
    ],
    highlights: [
      'Meta Ads Manager: 334 Campaigns Managed · $0.04 Min Cost/Msg',
      '14M+ Impressions and 5.5M+ unique people reached on lean budgets',
    ],
  },
  {
    id: 'seo',
    label: 'SEO Growth',
    icon: Search,
    client: 'Border Locksmiths & PixC Retouch',
    subline: 'Google Search Console & GA4 verified organic compounding',
    href: '/case-studies/pixc-retouch-global-seo',
    ctaLabel: 'Read Global & Local SEO Case Studies',
    images: [
      {
        src: '/images/growth-work/border-locksmiths/border-locksmiths-1.webp',
        alt: 'Border Locksmiths Google Search Console 2.1M impressions snapshot',
      },
      {
        src: '/images/growth-work/pixc-retouch/image-1.webp',
        alt: 'PixC Retouch six-month Search Console comparison showing +203% clicks',
      },
    ],
    highlights: [
      'Google Search Console: 2.1M Impressions · +203% Organic Click Surge',
      '91% of tracked keywords ranked in Top 10 across global & local silos',
    ],
  },
]

export default function CaseStudiesHero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [userInteracted, setUserInteracted] = useState(false)

  useEffect(() => {
    if (userInteracted) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % proofTabs.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [userInteracted])

  const activeTab = proofTabs[activeIndex]

  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 text-white sm:px-6 md:px-8 md:pb-24 md:pt-36">
      <div className="mx-auto w-full max-w-7xl">
        {/* Breadcrumb Header Row */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400"
          >
            <Link href="/" className="transition-colors duration-200 hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <span className="font-semibold text-purple-400">Case Studies</span>
          </nav>
        </div>

        {/* Symmetrical Two-Column Hero Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          {/* Left Column: Two-Tone H1 + Narrative + CTAs + Verified Metrics Strip */}
          <div className="space-y-6">
            <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              <span className="block text-white">Documented growth across systems.</span>
              <span className="block text-purple-600">Zero vanity. Pure proof.</span>
            </h1>

            <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              In-depth breakdowns of how Frame Cipher engineers measurable growth: from high-ROI{' '}
              <Link href="/services/paid-advertising/meta-ads" className={inlineLink}>
                Meta advertising
              </Link>{' '}
              campaigns and{' '}
              <Link href="/services/seo" className={inlineLink}>
                organic search
              </Link>{' '}
              dominance to{' '}
              <Link href="/services/website-design-development" className={inlineLink}>
                digital platforms
              </Link>{' '}
              and{' '}
              <Link href="/services/content-creation" className={inlineLink}>
                content systems
              </Link>{' '}
              built to scale.
            </p>

            {/* Symmetrical 52px Button Pair */}
            <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center">
              <PosterButton href="/contact" variant="primary" className="h-[52px]">
                Book a Strategy Call
              </PosterButton>
              <PosterButton href="/projects" variant="outline" className="h-[52px]">
                View Archive Portfolio
              </PosterButton>
            </div>

            {/* Clean Tabular Metrics Strip */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-7 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                    <AnimatedCounter
                      value={stat.value}
                      duration={1300}
                      suffixClassName="text-purple-600 font-semibold"
                    />
                  </p>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Verified Proof Dossier */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-6">
            {/* Discipline Switcher Tabs */}
            <div
              className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-[#09090B] p-1.5"
              role="tablist"
              aria-label="Verified case study disciplines"
            >
              {proofTabs.map((tab, idx) => {
                const Icon = tab.icon
                const isActive = idx === activeIndex
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setUserInteracted(true)
                      setActiveIndex(idx)
                    }}
                    className={`flex min-h-[42px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                      isActive
                        ? 'border border-white/[0.12] bg-[#18181B] text-white'
                        : 'border border-transparent text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-purple-600" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Real First-Party Analytics Proof Frames (Zero overlays on images) */}
            <div key={activeTab.id} className="mt-4 transition-opacity duration-300">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeTab.images.map((img) => (
                  <div
                    key={img.src}
                    className="aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                      loading="eager"
                    />
                  </div>
                ))}
              </div>

              {/* Metadata Caption Below Visuals */}
              <div className="mt-4 border-t border-white/[0.08] pt-4">
                <p className="font-heading text-base font-medium tracking-tight text-white sm:text-lg">
                  {activeTab.client}
                </p>
                <p className="mt-1 text-sm font-normal leading-relaxed text-zinc-400">
                  {activeTab.subline}
                </p>
              </div>

              {/* Verified Outcomes Checklist */}
              <div className="mt-4 space-y-2.5">
                {activeTab.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-zinc-200">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action Link */}
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <Link
                href={activeTab.href}
                className="group flex min-h-[44px] items-center justify-between rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600/60 hover:bg-white/[0.06] hover:text-white"
              >
                <span className="truncate">{activeTab.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-purple-600 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="-mx-4 mt-14 md:-mx-8">
        <TypeMarquee items={caseStudyMarqueeItems} slow />
      </div>
    </section>
  )
}
