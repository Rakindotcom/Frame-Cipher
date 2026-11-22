'use client'

import React from 'react'
import { CheckCircle2, FileText } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import AnimatedCounter from '../../../home/AnimatedCounter'

const kpiReceipts = [
  { value: 100, suffix: '%', label: 'Crawl Coverage', sub: 'Zero critical 4xx/5xx blocks' },
  { value: 0.8, prefix: '< ', suffix: 's', label: 'LCP Web Vitals', sub: 'Production 75th percentile' },
  { value: 0, suffix: '', label: 'Indexation Conflicts', sub: 'Clean canonical signals' },
  { value: 2.1, suffix: 'M', label: 'Search Impressions', sub: 'Documented growth proof' },
]

const metrics = [
  'Indexation improvements',
  'Crawlability improvements',
  'Core Web Vitals changes',
  'Organic clicks and impressions',
  'Organic traffic changes',
  'Ranking and page visibility changes',
  'Technical errors resolved',
  'Migration performance',
  'Qualified leads or conversions',
]

export default function Results() {
  return (
    <section className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Technical SEO Results &amp; Case Studies
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Technical SEO results should be measured using meaningful technical and business data rather than isolated audit scores.
          </p>
        </div>

        {/* Modality C / F: 4-Column Animated Counter Metric Receipt Bento */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {kpiReceipts.map((kpi, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              <div className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-white tabular-nums">
                <AnimatedCounter
                  value={kpi.value}
                  prefix={kpi.prefix || ''}
                  suffix={kpi.suffix || ''}
                  duration={1400}
                  replay={true}
                  suffixClassName="text-purple-600"
                />
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium text-zinc-200">
                {kpi.label}
              </div>
              <p className="mt-1 text-[11px] sm:text-xs text-zinc-500 font-mono">
                {kpi.sub}
              </p>
            </div>
          ))}
        </div>

        {/* 2-Column Layout */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: 9 Measurable Factors (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white mb-2">
                Measurable Technical Metrics
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed mb-6">
                Where verified data and client permission are available, case studies can document:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#09090B] p-3.5"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-medium text-zinc-200">
                      {metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Documentation Standard & Verified Case Study (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Documentation Principle */}
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-3 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-purple-400">
                <FileText className="h-4 w-4 text-purple-600" aria-hidden="true" />
                <span>Documentation Standard</span>
              </div>
              <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                How each case study is documented
              </h3>
              <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                Each case study should explain the initial technical problem, work performed, implementation period, and measurable outcome.
              </p>
              <div className="pt-2 border-t border-white/[0.06]">
                <p className="text-xs text-zinc-400 font-normal">
                  Only verified Framecipher results should be published here.
                </p>
              </div>
            </div>

            {/* Verified Case Study Card */}
            <div className="relative rounded-2xl border border-purple-600/30 bg-[#121214] p-6 sm:p-7 space-y-4 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-purple-400">
                  Verified Case Study
                </span>
                <span className="font-mono text-[11px] text-zinc-400">SEO &amp; Architecture</span>
              </div>
              <h4 className="font-heading text-xl font-medium tracking-tight text-white">
                Jarixo Topical Map &amp; Search Visibility
              </h4>
              <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                Full technical cleanup, internal link restructuring, and canonical mapping resulting in sustained organic discovery.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <PosterButton href="/case-studies/jarixo-topical-map-seo-visibility" variant="primary">
                  Read Case Study &rarr;
                </PosterButton>
                <PosterButton href="/case-studies" variant="outline">
                  View All Studies
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
