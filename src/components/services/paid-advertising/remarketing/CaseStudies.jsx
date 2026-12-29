'use client'

import React from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import PosterButton from '../../../home/PosterButton'

const remarketingCaseStudies = [
  {
    slug: 'sumons-aroma-messenger-commerce',
    client: "Sumon's Aroma & Sister Brands",
    category: 'Dynamic Catalog Retargeting',
    image: '/images/growth-work/paid-ads/sumons-aroma.webp',
    outcome: '1.6M Impressions',
    stat: '<$0.10 Per Re-Engagement',
    spend: '$756.71 Across 36 Campaigns',
    desc: 'Conversational re-engagement sequences and catalog drop-off recovery across partner fragrance lines, driving messaging interactions below $0.10 with high checkout completion.',
    metrics: [
      { val: '<$0.10', lbl: 'Cost / Re-Engage' },
      { val: '36', lbl: 'Campaigns' },
      { val: '1.6M', lbl: 'Impressions' },
      { val: '$756', lbl: 'Total Spend' },
    ],
  },
  {
    slug: 'ruposhi-mart-meta-ads',
    client: 'Ruposhi Mart & Partner Brands',
    category: 'Fashion Multi-Brand Retargeting',
    image: '/images/growth-work/paid-ads/ruposhi-mart.webp',
    outcome: '7.28M Impressions',
    stat: '1.8M Unique Reach',
    spend: '$6,315.66 Across 138 Campaigns',
    desc: 'Multi-brand catalog retargeting with strict past-buyer exclusions. Maintained low frequency across 6 lifestyle brands while scaling repeat purchases throughout seasonal collections.',
    metrics: [
      { val: '7.28M', lbl: 'Impressions' },
      { val: '1.8M', lbl: 'Audience Reach' },
      { val: '138', lbl: 'Campaigns' },
      { val: '$6,315', lbl: 'Total Spend' },
    ],
  },
  {
    slug: 'luxury-beauty-rwt-meta-ads',
    client: 'Luxury Beauty - RWT',
    category: 'Direct-Response Retargeting',
    image: '/images/growth-work/paid-ads/luxury-beauty-rwt.webp',
    outcome: 'Single-Digit CPA',
    stat: '388K People Reached',
    spend: '$350.23 Across 23 Campaigns',
    desc: 'Short-cycle sales retargeting designed to eliminate audience fatigue. Re-engaged high-intent skincare browsers, delivering low single-digit acquisition cost per order.',
    metrics: [
      { val: 'Single-Digit', lbl: 'CPA per Order' },
      { val: '488K', lbl: 'Impressions' },
      { val: '388K', lbl: 'People Reached' },
      { val: '$350', lbl: 'Total Spend' },
    ],
  },
]

export default function CaseStudies() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Remarketing &amp; Retargeting Case Studies.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Real multi-brand e-commerce and direct-response remarketing campaigns built around dynamic catalogs, segmented behavioral windows, frequency caps, and documented customer acquisition metrics.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {remarketingCaseStudies.map((study, idx) => (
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
                      alt={`${study.client} remarketing performance`}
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

        {/* Action Bar */}
        <div className="relative overflow-hidden flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-purple-600 shrink-0" aria-hidden="true" />
              <span>Fatigue Prevention &amp; Privacy First</span>
            </div>
            <p className="text-sm text-zinc-300 max-w-xl font-normal leading-relaxed">
              We never show repetitive ads to past converters or unsegmented lists. Every campaign deploys strict recency windows and first-party suppression lists.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <PosterButton href="/case-studies" variant="outline" className="whitespace-nowrap">
              View All Case Studies &rarr;
            </PosterButton>
            <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
              Get Retargeting Audit &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
