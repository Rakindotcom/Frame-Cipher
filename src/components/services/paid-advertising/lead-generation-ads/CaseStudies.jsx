'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const leadGenCaseStudies = [
  {
    slug: 'rpl-consultancy-meta-ads',
    client: 'RPL Consultancy',
    category: 'Immigration & Education Visa',
    image: '/images/growth-work/paid-ads/rpl-consultancy.webp',
    outcome: '$1.42 Cost Per Lead',
    stat: '663K+ People Reached',
    spend: '$273.17 Across 8 Campaigns',
    desc: 'Instant lead-form campaigns converted qualified Australian migration and study applicants at $1.42 per lead. Awareness campaigns reached 329,646 people using ad-set budget optimization.',
    metrics: [
      { val: '$1.42', lbl: 'Cost / Lead' },
      { val: '1.15M', lbl: 'Impressions' },
      { val: '663K', lbl: 'Reach' },
      { val: '$273', lbl: 'Total Spend' },
    ],
  },
  {
    slug: 'rihawebtech-meta-ads',
    client: 'Riha Webtech',
    category: 'B2B Digital Services',
    image: '/images/growth-work/paid-ads/riha-webtech.webp',
    outcome: '$0.04 Min Inquiring Lead',
    stat: '275K Impressions',
    spend: '$431 Across 18 Campaigns',
    desc: 'High-intent B2B service lead acquisition with separate creative angles per service tier, yielding qualified enterprise discussions at $0.04 to $0.15 per conversation.',
    metrics: [
      { val: '$0.04', lbl: 'Min Cost' },
      { val: '275K', lbl: 'Impressions' },
      { val: '18', lbl: 'Campaigns' },
      { val: '$431', lbl: 'Total Spend' },
    ],
  },
  {
    slug: 'ipb-edu-happy-tours-meta-ads',
    client: 'IPB Edu & Happy Tours',
    category: 'Education & Tour Consultancy',
    image: '/images/growth-work/paid-ads/ipb-happy-tours.webp',
    outcome: '$0.09 - $0.15 Per Inquiry',
    stat: '1.83M Impressions',
    spend: '$1,141.45 Across 37 Campaigns',
    desc: 'Generated steady student visa consultations and travel booking inquiries with rapid weekly creative refreshes, outperforming competitors on modest daily ad budgets.',
    metrics: [
      { val: '$0.09', lbl: 'Min Cost / Msg' },
      { val: '1.83M', lbl: 'Impressions' },
      { val: '37', lbl: 'Campaigns' },
      { val: '$1,141', lbl: 'Total Spend' },
    ],
  },
]

export default function CaseStudies() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Lead Generation Case Studies.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Real B2B and high-ticket service lead generation campaigns with verified spend figures, cost-per-lead benchmarks, and documented qualification outcomes.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadGenCaseStudies.map((study, idx) => (
            <article
              key={study.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <div>
                {/* Clean, Unobstructed Image (Zero overlays or badges on photo) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-zinc-950">
                  <Link href={`/case-studies/${study.slug}`} className="block h-full w-full">
                    <img
                      src={study.image}
                      alt={`${study.client} lead generation performance`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                    <span className="truncate">{study.category}</span>
                    <span className="shrink-0 text-zinc-500 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-medium text-white">
                      <Link href={`/case-studies/${study.slug}`} className="hover:text-zinc-200 transition-colors">
                        {study.client}
                      </Link>
                    </h3>
                    <div className="mt-1">
                      <span className="font-mono text-xl font-semibold text-white tabular-nums">
                        {study.outcome}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {study.desc}
                  </p>

                  {/* Flat Architectural Metrics Grid (Zero box-in-box) */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/[0.06] pt-4">
                    {study.metrics.map((m, mIdx) => (
                      <div key={mIdx}>
                        <div className="font-heading text-sm font-semibold text-white tabular-nums">{m.val}</div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{m.lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="border-t border-white/[0.08] px-6 py-3.5 flex items-center justify-between">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-zinc-300 transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">First-Party Data</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
