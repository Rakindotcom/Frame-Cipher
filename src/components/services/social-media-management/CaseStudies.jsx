'use client'

import React from 'react'
import Link from 'next/link'
import { TrendingUp, ArrowRight } from 'lucide-react'

const socialCaseStudies = [
  {
    slug: 'dr-ferdoush-saleheen',
    client: 'Dr. Ferdoush Saleheen',
    category: 'YouTube Channel Growth & Personal Branding',
    image: '/images/case-studies/ferdoush-saleheen/proof-youtube-analytics.webp',
    outcome: '108.9K+ Monthly Views (1 Lakh+)',
    stat: '15.3K Watch Hours & 7.2M+ FB Views',
    timeline: 'April to May 2026 (Ongoing)',
    desc: 'Scaled Dr. Ferdoush Saleheen from 400 subscribers, 368 lifetime watch hours, and roughly 7K monthly views to 108,887 views in 28 days (1 lakh+ views/month), 15.3K watch hours (>999% surge), and gained +1.2K subscribers in 28 days to cross 2,046 subscribers, alongside 7.2M+ views on Facebook.',
    metrics: [
      { val: '108.9K+', lbl: 'Monthly Views' },
      { val: '15.3K hrs', lbl: 'Watch Time' },
      { val: '2,046', lbl: 'Total Subs' },
      { val: '7.2M+', lbl: 'FB Views' },
    ],
  },
]

export default function CaseStudies() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Organic Social Growth &amp; Case Studies.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Real organic social media management and high-retention video production. We document starting baselines, the strategy deployed, and verifiable distribution outcomes.
          </p>
        </div>

        {/* Featured Case Study Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {socialCaseStudies.map((study) => (
            <article
              key={study.slug}
              className="lg:col-span-12 group relative flex flex-col lg:flex-row overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              {/* Media Preview (5 cols) */}
              <div className="relative aspect-[16/10] lg:aspect-auto lg:w-5/12 overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-zinc-950">
                <Link href={`/case-studies/${study.slug}`} className="block h-full w-full">
                  <img
                    src={study.image}
                    alt={`${study.client} social media case study`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>
              </div>

              {/* Content & Metrics (7 cols) */}
              <div className="p-6 sm:p-8 lg:w-7/12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                      Timeline: {study.timeline}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-300">
                      <TrendingUp className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                      Verified Reach
                    </span>
                  </div>

                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                    {study.category}
                  </p>

                  <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
                    <Link href={`/case-studies/${study.slug}`} className="hover:text-zinc-200 transition-colors">
                      {study.client}
                    </Link>
                  </h3>

                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                      {study.outcome}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">({study.stat})</span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {study.desc}
                  </p>
                </div>

                {/* Flat Architectural Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/[0.06] pt-5">
                  {study.metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="font-heading text-base font-semibold text-white tabular-nums">{m.val}</div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">{m.lbl}</div>
                    </div>
                  ))}
                </div>

                {/* Read Case Study Link */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-zinc-300 transition-colors"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
