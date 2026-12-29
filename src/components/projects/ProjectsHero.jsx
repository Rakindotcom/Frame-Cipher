'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  ArrowRight,
  Globe,
  TrendingUp,
  Clapperboard,
  Palette,
  Check,
} from 'lucide-react'
import PosterButton from '../home/PosterButton'
import AnimatedCounter from '../home/AnimatedCounter'
import { TypeMarquee } from '../Kinetic'

const inlineLink =
  'text-white underline underline-offset-4 decoration-white/30 hover:decoration-purple-500 hover:text-purple-400 transition-colors duration-200 font-medium'

const projectMarqueeItems = [
  'Websites & Web Apps',
  'Cinematic Video Production',
  'Short-Form Reels & Shorts',
  'Search Engine Optimization',
  'Algorithmic Paid Advertising',
  'Brand Visual Systems',
  'High-Retention Copywriting',
  'Full 360 Growth Systems',
]

const showcaseTabs = [
  {
    id: 'websites',
    label: 'Websites',
    icon: Globe,
    headline: '22+ Production Websites',
    subline: 'Next.js, Shopify & WordPress builds shipped for real brands',
    images: [
      { src: '/images/website-shots/jarixo.com.webp', alt: 'Jarixo Shopify wellness storefront' },
      { src: '/images/website-shots/rezaul-hossain.webp', alt: 'Rezaul Hossain executive portfolio website' },
      { src: '/images/website-shots/celero-bd.webp', alt: 'Celero corporate website' },
      { src: '/images/website-shots/dermaghor.com.webp', alt: 'Derma Ghor Next.js skincare platform' },
    ],
    highlights: [
      'Full-Stack Web: React, Next.js, Shopify, WordPress',
      'Conversion-focused e-commerce & executive brand platforms',
    ],
  },
  {
    id: 'growth',
    label: 'Growth & SEO',
    icon: TrendingUp,
    headline: 'Verified Search & Paid Growth',
    subline: '14M+ Meta impressions, 2.1M+ Search Console impressions',
    images: [
      { src: '/images/growth-work/border-locksmiths/border-locksmiths-1.webp', alt: 'Border Locksmiths Google Search Console growth' },
      { src: '/images/growth-work/paid-ads/sumons-aroma.webp', alt: 'Meta Ads Manager campaign results' },
      { src: '/images/case-studies/ferdoush-saleheen/proof-youtube-analytics.webp', alt: 'YouTube Studio 108.9K monthly views analytics' },
      { src: '/images/case-studies/ferdoush-saleheen/proof-1m-views.webp', alt: '1M+ breakout reel performance proof' },
    ],
    highlights: [
      'Growth Systems: Meta Andromeda Ads, Topical SEO Maps',
      'First-party Search Console, GA4 & Ads Manager reporting',
    ],
  },
  {
    id: 'studio',
    label: 'Studio & Video',
    icon: Clapperboard,
    headline: 'In-House Dhaka Production',
    subline: '4K multi-camera shoots, podcast rigs & DaVinci color suite',
    images: [
      { src: '/images/studio/studio-01-set.jpg', alt: 'FrameCipher Studio Dhaka cinema lighting set' },
      { src: '/images/studio/studio-02-podcast.jpg', alt: 'Multi-mic acoustic podcast studio recording' },
    ],
    highlights: [
      'Cinema Studio: Sony FX Rigs, DaVinci 4K Color Suite',
      'Long-form interviews, commercial spots & vertical Reels',
    ],
  },
  {
    id: 'branding',
    label: 'Brand Systems',
    icon: Palette,
    headline: '25+ Brand Visual Systems',
    subline: 'Campaign creatives, social identity kits & commercial design',
    images: [
      { src: '/images/graphics/1.webp', alt: 'Frame Cipher social media campaign graphic design showcase — conversion creative' },
      { src: '/images/graphics/2.webp', alt: 'Frame Cipher brand identity and digital advertising poster design' },
      { src: '/images/graphics/3.webp', alt: 'Frame Cipher e-commerce promotional visual and product art direction' },
      { src: '/images/graphics/4.webp', alt: 'Frame Cipher commercial branding and social visual system' },
    ],
    highlights: [
      'Consistent typography, packaging & campaign art direction',
      'Built for scroll-stopping clarity across paid and organic feeds',
    ],
  },
]

const heroStats = [
  { value: '22+', label: 'Live Websites' },
  { value: '35+', label: 'Video & Reels' },
  { value: '70+', label: 'Writing Samples' },
  { value: '14M+', label: 'Ad Impressions' },
]

export default function ProjectsHero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [userInteracted, setUserInteracted] = useState(false)

  useEffect(() => {
    if (userInteracted) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseTabs.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [userInteracted])

  const activeTab = showcaseTabs[activeIndex]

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
            <span className="font-semibold text-purple-400">Work &amp; Projects</span>
          </nav>
        </div>

        {/* Symmetrical Two-Column Hero Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          {/* Left Column: Two-Tone H1 + Narrative + CTAs + Accurate Metrics */}
          <div className="space-y-6">
            <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              <span className="block text-white">Creative work across formats.</span>
              <span className="block text-purple-600">Engineered to scale.</span>
            </h1>

            <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A comprehensive showcase of Frame Cipher work across{' '}
              <Link href="/services/paid-advertising" className={inlineLink}>
                paid advertising
              </Link>
              ,{' '}
              <Link href="/services/seo" className={inlineLink}>
                SEO growth
              </Link>
              ,{' '}
              <Link href="/services/website-design-development" className={inlineLink}>
                websites
              </Link>
              ,{' '}
              <Link href="/services/content-creation/video-production" className={inlineLink}>
                video productions
              </Link>
              , and{' '}
              <Link href="/services/content-creation/branding" className={inlineLink}>
                brand visual systems
              </Link>
              .
            </p>

            {/* Symmetrical 52px Button Pair */}
            <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center">
              <PosterButton href="/contact" variant="primary" className="h-[52px]">
                Start a Project
              </PosterButton>
              <PosterButton href="#portfolio-controls" variant="outline" className="h-[52px]">
                Filter Archive Work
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

          {/* Right Column: Interactive Multi-Discipline Portfolio Showcase */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-6">
            {/* Discipline Switcher Tabs */}
            <div
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-[#09090B] p-1.5 sm:grid-cols-4"
              role="tablist"
              aria-label="Featured portfolio disciplines"
            >
              {showcaseTabs.map((tab, idx) => {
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
                    className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                      isActive
                        ? 'bg-[#18181B] text-white border border-white/[0.12]'
                        : 'text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-purple-600" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Live Editorial Visual Frame (Zero overlays on images) */}
            <div className="mt-4">
              <div key={activeTab.id} className="transition-opacity duration-300">
                  <div
                    className={`grid gap-2.5 ${
                      activeTab.images.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
                    }`}
                  >
                    {activeTab.images.map((img) => (
                      <div
                        key={img.src}
                        className={`overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B] ${
                          activeTab.images.length === 2 ? 'aspect-[4/3]' : 'aspect-[16/10]'
                        }`}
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

                  {/* Clean Metadata Caption Below Visuals */}
                  <div className="mt-4 flex flex-col gap-1 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-heading text-base font-medium tracking-tight text-white sm:text-lg">
                        {activeTab.headline}
                      </p>
                      <p className="mt-1 text-sm font-normal leading-relaxed text-zinc-400">
                        {activeTab.subline}
                      </p>
                    </div>
                  </div>

                  {/* Checklist Deliverables */}
                  <div className="mt-4 space-y-2.5">
                    {activeTab.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-zinc-200">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
              </div>
            </div>

            {/* Footer Action Link */}
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <Link
                href="/case-studies"
                className="group flex min-h-[44px] items-center justify-between rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600/60 hover:bg-white/[0.06] hover:text-white"
              >
                <span>Explore Verified Case Studies</span>
                <ArrowRight className="h-4 w-4 text-purple-600 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="-mx-4 mt-14 md:-mx-8">
        <TypeMarquee items={projectMarqueeItems} slow />
      </div>
    </section>
  )
}
