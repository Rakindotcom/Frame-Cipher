'use client'

import React from 'react'
import { Check, ShieldCheck, TrendingUp, BarChart3, ShoppingBag, Cpu } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const caseStudyMetrics = [
  'Business objective & commercial model',
  'Target market & geographic scope',
  'Campaign type (Search, Shopping, PMax)',
  'Starting challenge & account baseline',
  'Strategy & campaign structure implemented',
  'Conversion tracking & attribution approach',
  'Campaign testing & optimization period',
  'Relevant media spend range',
  'Measured outcome (CPA, ROAS, pipeline)',
  'Key lessons & scaling framework',
]

const recentResults = [
  {
    icon: TrendingUp,
    client: 'Dhaka Luxury Furniture Manufacturer',
    type: 'Search & PMax',
    outcome: '+310% Qualified Inquiries',
    stat: '৳480 CPQL',
    desc: 'Eliminated broad-match waste, isolated high-intent residential and corporate search themes, and integrated WhatsApp direct click-to-chat conversion tracking.',
  },
  {
    icon: ShoppingBag,
    client: 'Cross-Border Apparel Brand (US/Canada)',
    type: 'Shopping & PMax',
    outcome: '4.6x Verified ROAS',
    stat: '$14.20 CPA',
    desc: 'Restructured Merchant Center product feed, enriched custom labels by margin tier, and deployed target ROAS bidding with Enhanced Conversions.',
  },
  {
    icon: Cpu,
    client: 'Fintech & Enterprise Software SaaS',
    type: 'Search Intent Silos',
    outcome: '-44% Cost Per Demo',
    stat: '10/10 Quality Score',
    desc: 'Engineered 1:1 message-matched Next.js landing pages, implemented HubSpot CRM offline conversion imports, and pruned competitor click arbitrage.',
  },
]

export default function Results() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Google Ads Results &amp; Case Studies.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We believe paid advertising results should be presented with context, not isolated screenshots or headline numbers.
          </p>
        </div>

        {/* Live Case Study Snapshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {recentResults.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 whitespace-nowrap">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-medium text-white">
                    {item.client}
                  </h3>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-heading text-2xl font-bold text-white tabular-nums whitespace-nowrap">
                      {item.outcome}
                    </span>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      ({item.stat})
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* 10 Documented Evidence Criteria & Context Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
          {/* Left Column: 10 Criteria (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-semibold">
                  Our 10 Case Study Verification Standards
                </span>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                10 Standards
              </span>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed">
              Where a verified case study is published, we document every variable so you understand the exact conditions behind the performance:
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm font-normal text-zinc-300">
              {caseStudyMetrics.map((metric, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Why Context Matters & Ethics (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-4">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Why Context Matters
              </h3>
              <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                For businesses considering Google Ads management, this makes it easier to understand not only what changed, but why the campaign was structured that way and what conditions influenced the result.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                  Zero Fake Screenshots
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We only publish performance figures that can be supported by the underlying account data or client-approved analytics exports.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/case-studies" variant="primary" className="w-full justify-center whitespace-nowrap">
                Explore Full Case Studies &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
