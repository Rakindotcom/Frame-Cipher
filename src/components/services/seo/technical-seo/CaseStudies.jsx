'use client'

import React from 'react'
import { growthCaseStudies } from '../../../../data/growthWork'
import CaseStudyPortfolioCard from '../../../case-studies/CaseStudyPortfolioCard'
import PosterButton from '../../../home/PosterButton'
import { CheckCircle2 } from 'lucide-react'

const slugs = ['border-locksmiths-local-seo', 'jarixo-topical-map-seo-visibility']

export default function CaseStudies() {
  const displayStudies = slugs
    .map((slug) => growthCaseStudies.find((s) => s.slug === slug))
    .filter(Boolean)

  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Technical SEO Architecture & Case Studies.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Solving crawl errors, schema markup, canonical conflicts, robots.txt directives, and core web vitals for measurable search gains from zero to 2.1M impressions.
          </p>
        </div>

        {/* Portfolio Cards Grid (2-Column Balanced Display) */}
        <div className="grid gap-6 sm:grid-cols-2">
          {displayStudies.map((study, index) => (
            <CaseStudyPortfolioCard key={study.slug} study={study} index={index} />
          ))}
        </div>

        {/* Bottom Trust & Navigation Bar */}
        <div className="relative mt-12 flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Documented First-Party Evidence</span>
            </div>
            <p className="text-sm text-zinc-300 max-w-xl">
              Every case study details the baseline audit, technical fixes, keyword mapping, on-page optimization, and verified Search Console growth.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <PosterButton href="/case-studies" variant="outline">
              Explore All Case Studies
            </PosterButton>
            <PosterButton href="/contact" variant="primary">
              Discuss Your SEO Goals
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
