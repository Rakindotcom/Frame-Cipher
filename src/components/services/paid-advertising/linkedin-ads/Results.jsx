'use client'

import React from 'react'
import { Check, ShieldCheck, ArrowRight, BarChart3, TrendingUp } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'
import Link from 'next/link'

const caseStudyMetrics = [
  'Business objective',
  'Industry',
  'Target market',
  'Ideal customer profile',
  'Campaign objective',
  'Audience strategy',
  'Ad format',
  'Offer',
  'Tracking setup',
  'Campaign period',
  'Advertising spend range',
  'Leads generated',
  'Qualified leads',
  'Opportunities',
  'Pipeline or revenue where measurable',
  'Key optimization decisions',
  'Outcome',
]

const b2bCaseStudies = [
  {
    slug: 'rihawebtech-meta-ads',
    client: 'Riha Webtech',
    category: 'B2B Digital Services & Tech',
    image: '/images/growth-work/paid-ads/riha-webtech.webp',
    outcome: '$0.04 Min Inquiring Lead',
    stat: '275K Impressions',
    spend: '$431 Managed Spend',
    desc: 'High-intent B2B service lead acquisition with separate creative angles per service tier, yielding qualified enterprise discussions at $0.04 to $0.15 per conversation.',
  },
  {
    slug: 'rpl-consultancy-meta-ads',
    client: 'RPL Consultancy',
    category: 'Professional Services & Visa',
    image: '/images/growth-work/paid-ads/rpl-consultancy.webp',
    outcome: '$1.42 Cost Per Lead',
    stat: '663K+ People Reached',
    spend: '$273.17 Managed Spend',
    desc: 'Instant lead-form campaigns converted qualified high-ticket applicants at $1.42 per lead with strict qualification criteria and CRM verification.',
  },
]

export default function Results() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            LinkedIn Ads Results &amp; Case Studies.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            B2B advertising results must be evaluated in commercial context. We connect audience targeting, job seniority filters, and commercial qualification criteria directly to closed-won pipeline outcomes.
          </p>
        </div>

        {/* Modality F: Pure Editorial B2B Case Study Cards (Zero Photo Overlays / Scrims) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {b2bCaseStudies.map((study) => (
            <article
              key={study.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#09090B]">
                  <Link href={`/case-studies/${study.slug}`} className="block h-full w-full">
                    <img
                      src={study.image}
                      alt={`${study.client} B2B performance`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                </div>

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
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex w-full min-h-[44px] items-center justify-between rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600/50 hover:bg-purple-600/10 hover:text-white"
                >
                  <span className="whitespace-nowrap">Explore B2B Case Study</span>
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 2-Column Split: Case Study Metrics Grid vs. Context & Integrity Cards */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: 17 Structured Metrics (7 cols) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                  Case Study Verification Standards
                </span>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                17 Standards
              </span>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed font-normal">
              Where verified Framecipher case studies are available, we document:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-zinc-300">
              {caseStudyMetrics.map((metric, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Context Philosophy & Standards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-3">
              <h3 className="font-heading text-xl font-medium text-white">
                Why Context Matters in B2B
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                A meaningful LinkedIn case study should show more than raw lead volume. It should explain whether the leads matched the intended ideal customer profile (ICP), job functions, company size tiers, and progressed through the sales pipeline.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                  Verification Guarantee
                </span>
              </div>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                We do not publish performance figures that cannot be supported by the underlying ad account or approved client analytics evidence.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/case-studies" variant="outline" className="w-full justify-center whitespace-nowrap">
                View All Case Studies &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
