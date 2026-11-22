'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, ShieldCheck, CheckCircle2, Activity, FileText, Sparkles, Bot } from 'lucide-react'
import PosterButton from '../../home/PosterButton'
import SeoHeroSearchVisual from './SeoHeroSearchVisual'

const pillars = [
  {
    num: '01',
    icon: Activity,
    title: 'Technical Health',
    detail: 'Crawlability, Core Web Vitals, SSR rendering, and indexation hygiene.',
  },
  {
    num: '02',
    icon: FileText,
    title: 'Search Intent & Content',
    detail: 'Mapping buyer queries to high-converting product and service pages.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Authority Building',
    detail: 'Editorial PR, contextual citations, and sustainable domain trust.',
  },
  {
    num: '04',
    icon: Bot,
    title: 'AI Search Optimization',
    detail: 'Answer engine optimization, structured schema, and entity clarity.',
  },
]

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    'Rankings that support real business growth. Framecipher combines technical SEO, content strategy, on-page optimization, authority building, local and ecommerce SEO, and AI search optimization under one in-house team. We help businesses in Bangladesh and international markets turn search visibility into qualified traffic, leads, calls, and sales.'

  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumbs (§2.3 Clearance Standard) */}
          <nav
            aria-label="Breadcrumb navigation"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400"
          >
            <Link href="/" className="shrink-0 whitespace-nowrap transition-colors duration-200 hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link href="/services" className="shrink-0 whitespace-nowrap transition-colors duration-200 hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <span className="shrink-0 whitespace-nowrap text-purple-400">Search Engine Optimization</span>
          </nav>

          {/* Grid Layout: Left Content, Right Animated Search Console */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Display H1 - Two-Color Display Rule (Directive 3) */}
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[0.94] tracking-tight text-white break-normal hyphens-none">
                Search Engine Optimization{' '}
                <span className="block text-purple-600">Services in Bangladesh.</span>
              </h1>

              {/* Subtitle / Lead Paragraph */}
              <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                  <span>One In-House Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Built for Conversion</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-600" aria-hidden="true" />
                  <span>Zero Spam Backlinks</span>
                </div>
              </div>

              {/* Button Pair */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <PosterButton href="/contact" variant="primary" className="w-full sm:w-auto justify-center">
                  Get a Free SEO Audit
                </PosterButton>
                <PosterButton href="#offerings" variant="outline" className="w-full sm:w-auto justify-center">
                  Talk to the Framecipher SEO Team
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Live Animated Search Engine Terminal (6 cols) */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <SeoHeroSearchVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Modality C: Architectural Divided Column Band */}
      <section className="border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.num}
                  className="group relative flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#121214] sm:p-8"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        {pillar.num}
                      </span>
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-normal leading-relaxed text-zinc-400">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
