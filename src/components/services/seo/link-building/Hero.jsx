'use client'

import React from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Globe2,
  Newspaper,
  Compass,
  Link2,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import LinkBuildingVisual from './LinkBuildingVisual'

const pillars = [
  {
    num: '01',
    icon: Globe2,
    title: 'High-Relevance Placements',
    detail: 'Curated publisher niches with contextual topical alignment and real traffic.',
  },
  {
    num: '02',
    icon: Newspaper,
    title: 'Digital PR & Press Mentions',
    detail: 'Editorial press citations, thought leadership, and brand authority signals.',
  },
  {
    num: '03',
    icon: Compass,
    title: 'Competitor Link Reclamation',
    detail: 'Unlinked mentions, broken backlink retrieval, and equity gap recovery.',
  },
  {
    num: '04',
    icon: Link2,
    title: 'Zero PBN & Scheme Risk',
    detail: 'Strict manual outreach with zero automated networks or footprint hazards.',
  },
]

export default function Hero({ service }) {
  const subtitle =
    service?.shortDesc ||
    'Strong search visibility does not come from on-page optimization alone. External links, brand mentions, and publisher relationships contribute to how a website is discovered and evaluated. Framecipher provides off-page SEO and link building built around relevance, editorial quality, and manual outreach across Bangladesh, the US, UK, Australia, Canada, and UAE.'

  const quote =
    service?.quote ||
    "The links that actually help a site are the ones that would exist even if Google didn't. A link earned because the content deserved it holds up. A link bought because a tool made it easy usually doesn't."

  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumbs - Direct clearance to H1 per Directive 9 & Guardrail 7 */}
          <nav
            aria-label="Breadcrumbs"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 whitespace-nowrap transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
            <Link href="/services" className="shrink-0 whitespace-nowrap transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
            <Link href="/services/seo" className="shrink-0 whitespace-nowrap transition-colors hover:text-white">
              SEO
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
            <span className="shrink-0 whitespace-nowrap text-purple-400 font-medium">Off-Page SEO &amp; Link Building</span>
          </nav>

          {/* Grid Layout: Left Content, Right Animated Visual */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Display H1 - Two-Color Rule: Pure White Line 1, Deep Purple Line 2, Zero Italics */}
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.0] tracking-tight text-white break-normal hyphens-none">
                Best Off-Page SEO &amp; <br />
                <span className="text-purple-600">Link Building in Bangladesh.</span>
              </h1>

              {/* Subtitle / Lead Paragraph */}
              <p className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                  <span>100% In-House Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Manual Outreach Only</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                  <span>Zero Link Network Risk</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <PosterButton href="/contact" variant="primary" className="w-full sm:w-auto justify-center">
                  Get Free Consultation &rarr;
                </PosterButton>
                <PosterButton href="/services/seo" variant="outline" className="w-full sm:w-auto justify-center">
                  Explore All SEO Services &rarr;
                </PosterButton>
              </div>
            </div>

            {/* Right Column (6 cols) */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <LinkBuildingVisual />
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
                      <Icon
                        className="h-6 w-6 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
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

      {/* PHILOSOPHY QUOTE BANNER */}
      {quote && (
        <section className="border-b border-white/[0.08] bg-[#121214] px-4 py-12 sm:px-6 md:px-8 md:py-16">
          <div className="mx-auto max-w-5xl text-center">
            <blockquote className="font-heading text-lg sm:text-xl md:text-2xl font-medium uppercase tracking-tight text-white leading-relaxed">
              &ldquo;{quote}&rdquo;
            </blockquote>
            <p className="mt-3 font-mono text-xs text-purple-400 uppercase tracking-widest">
              Framecipher Editorial &amp; Authority Standards
            </p>
          </div>
        </section>
      )}
    </div>
  )
}
