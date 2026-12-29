'use client'

import React from 'react'
import { Check, ShieldCheck, ArrowRight, TrendingUp, BarChart3 } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import Link from 'next/link'

const caseStudyMetrics = [
  'Business objective & commercial model',
  'Industry vertical & market niche',
  'Target geography (Domestic or Global)',
  'Starting challenge & historical CPA baseline',
  'Campaign objective & Advantage+ setup',
  'Creative strategy, hooks & asset mix',
  'Pixel, CAPI & offline tracking setup',
  'Campaign testing & scaling period',
  'Verified advertising spend range',
  'Cost per result (CPA, CPQL, CPR)',
  'Revenue, AOV & verified ROAS',
  'Key optimization & fatigue decisions',
  'Final commercial business outcome',
]

const verifiedMetaCaseStudies = [
  {
    slug: 'sumons-aroma-messenger-commerce',
    client: "Sumon's Aroma & Sister Brands",
    category: 'Fragrance & D2C Commerce',
    image: '/images/growth-work/paid-ads/sumons-aroma.webp',
    outcome: '1.6M Impressions',
    stat: '<$0.10 Per Msg',
    spend: '$756.71 Across 36 Campaigns',
    desc: 'Frequent, low-cost creative refreshes across sister brands generated messaging conversations below $0.10, reaching over a million unique people with blended CPMs below $0.50.',
    metrics: [
      { val: '36', lbl: 'Campaigns' },
      { val: '$756.71', lbl: 'Spend' },
      { val: '1.6M', lbl: 'Impressions' },
      { val: '<$0.10', lbl: 'Cost / Msg' },
    ],
  },
  {
    slug: 'ruposhi-mart-meta-ads',
    client: 'Ruposhi Mart & Partner Brands',
    category: 'Fashion & E-Commerce',
    image: '/images/growth-work/paid-ads/ruposhi-mart.webp',
    outcome: '7.28M Impressions',
    stat: '1.8M People Reached',
    spend: '$6,315.66 Across 138 Campaigns',
    desc: 'Six apparel & beauty brands managed across 138 campaigns. Catalog sales and broad targeting maintained high reach and low CPMs across sustained retail cycles.',
    metrics: [
      { val: '138', lbl: 'Campaigns' },
      { val: '$6,315.66', lbl: 'Spend' },
      { val: '7.28M', lbl: 'Impressions' },
      { val: '1.8M', lbl: 'Reach' },
    ],
  },
  {
    slug: 'rihawebtech-meta-ads',
    client: 'Riha Webtech',
    category: 'B2B Digital Services',
    image: '/images/growth-work/paid-ads/riha-webtech.webp',
    outcome: '275K Impressions',
    stat: '$0.04 Min Cost / Msg',
    spend: '$431 Across 18 Campaigns',
    desc: 'One creative angle per service line gave Meta cleaner intent signals, driving qualified business inquiries at $0.04 to $0.15 per conversation.',
    metrics: [
      { val: '18', lbl: 'Campaigns' },
      { val: '$431', lbl: 'Spend' },
      { val: '275K', lbl: 'Impressions' },
      { val: '$0.04', lbl: 'Min Cost' },
    ],
  },
  {
    slug: 'rpl-consultancy-meta-ads',
    client: 'RPL Consultancy',
    category: 'Overseas Visa Consultancy',
    image: '/images/growth-work/paid-ads/rpl-consultancy.webp',
    outcome: '$1.42 Cost Per Lead',
    stat: '1.15M Impressions',
    spend: '$273.17 Across 8 Campaigns',
    desc: 'Lead-form campaigns converted qualified visa applicants at $1.42 per lead. Awareness campaigns reached 329,646 people using ad-set budget optimization.',
    metrics: [
      { val: '8', lbl: 'Campaigns' },
      { val: '$273.17', lbl: 'Spend' },
      { val: '1.15M', lbl: 'Impressions' },
      { val: '$1.42', lbl: 'Cost / Lead' },
    ],
  },
]

export default function Results() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Meta Ads Results &amp; Case Studies.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Real campaigns managed across fragrance, fashion retail, B2B services, and education consultancy. We present verified Meta Ads performance with full commercial context, honest spend figures, and documented business outcomes.
          </p>
        </div>

        {/* Modality F: Pure Editorial Case Study Cards Grid (Zero Overlays / Scrims on Photos) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {verifiedMetaCaseStudies.map((study) => (
            <article
              key={study.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <div>
                {/* Pure Unobstructed Editorial Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#09090B]">
                  <Link href={`/case-studies/${study.slug}`} className="block h-full w-full">
                    <img
                      src={study.image}
                      alt={`${study.client} Meta Ads performance`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3 font-mono text-xs text-zinc-400">
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <TrendingUp className="h-4 w-4 text-purple-600 shrink-0" aria-hidden="true" />
                      <span>{study.category}</span>
                    </span>
                    <span className="tabular-nums whitespace-nowrap">{study.spend}</span>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl font-medium text-white">
                      <Link href={`/case-studies/${study.slug}`}>
                        {study.client}
                      </Link>
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-heading text-2xl font-bold text-white tabular-nums whitespace-nowrap">
                        {study.outcome}
                      </span>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                        ({study.stat})
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                    {study.desc}
                  </p>

                  {/* Clean Divided 4-Column Metric Strip (No Box-in-Box) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] border-t border-white/[0.08] pt-4 text-center">
                    {study.metrics.map((m, idx) => (
                      <div key={idx} className="px-2 py-1.5">
                        <div className="font-heading text-sm font-semibold text-white tabular-nums whitespace-nowrap">
                          {m.val}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                          {m.lbl}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Canonical Rounded-XL Action Button Footer */}
              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex w-full min-h-[44px] items-center justify-between rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600/50 hover:bg-purple-600/10 hover:text-white"
                >
                  <span className="whitespace-nowrap">Read Full Case Study</span>
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 13 Documented Evidence Standards & Portfolio Anchor Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                  Our 13 Case Study Verification Variables
                </span>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                13 Variables
              </span>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed font-normal">
              Where verified Framecipher case studies are published, we document every variable so you understand the exact conditions and levers behind the performance:
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm font-normal text-zinc-300">
              {caseStudyMetrics.map((metric, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Lifetime Portfolio Card & CTA (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-4">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Facebook &amp; Instagram Ads Portfolio
              </h3>
              <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                Across 334 campaigns and $9,988.16 in managed ad spend, these accounts generated over 14 million impressions and reached more than 5.5 million people with creative-led delivery architectures.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2 font-mono text-xs">
                <div className="border-l-2 border-purple-600 pl-3">
                  <span className="block font-heading text-lg font-bold text-white tabular-nums">14M+</span>
                  <span className="text-zinc-400 uppercase text-[10px] whitespace-nowrap">Impressions</span>
                </div>
                <div className="border-l-2 border-purple-600 pl-3">
                  <span className="block font-heading text-lg font-bold text-white tabular-nums">5.5M+</span>
                  <span className="text-zinc-400 uppercase text-[10px] whitespace-nowrap">People Reached</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                  Zero Faked Metrics Policy
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We do not publish performance figures that cannot be verified by underlying ad account exports or client-approved analytics data.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <PosterButton href="/case-studies/facebook-instagram-ads-portfolio" variant="primary" className="w-full justify-center whitespace-nowrap">
                View 7-Account Meta Portfolio &rarr;
              </PosterButton>
              <PosterButton href="/case-studies" variant="outline" className="w-full justify-center whitespace-nowrap">
                Explore All Client Case Studies &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
