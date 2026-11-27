'use client'

import React from 'react'
import { growthCaseStudies } from '../../../data/growthWork'
import CaseStudyPortfolioCard from '../../case-studies/CaseStudyPortfolioCard'
import PosterButton from '../../home/PosterButton'
import { CheckCircle2 } from 'lucide-react'

const paidAdsCaseStudies = growthCaseStudies.filter((study) => study.category === 'Paid Ads')

export default function CaseStudies() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Paid Advertising Results &amp; Case Studies.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Real paid campaigns with documented starting points, the work performed, and measurable outcomes tracked through platform and analytics reporting.
          </p>
        </div>

        {/* Case Studies Media Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {paidAdsCaseStudies.map((study, index) => (
            <CaseStudyPortfolioCard key={study.slug} study={study} index={index} />
          ))}
        </div>

        {/* Action Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <PosterButton href="/case-studies" variant="outline">
            View All Case Studies &rarr;
          </PosterButton>
          <PosterButton href="/contact" variant="primary">
            Get Your Free Ad Audit &rarr;
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
