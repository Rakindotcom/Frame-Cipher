'use client'

import React from 'react'
import Link from 'next/link'
import {
  Calculator,
  ArrowRight,
  Search,
  Share2,
  Briefcase,
  ShoppingBag,
  Bot,
  Download,
  Star,
  Activity,
} from 'lucide-react'
import { AutoLinks } from '../../seo/AutoLinks'

const decisionAreas = [
  {
    icon: Search,
    num: '01',
    title: 'Search & High-Intent Demand',
    body: 'Search advertising is useful when potential customers already express demand through relevant queries. The key question is whether those searches have enough commercial intent to justify the cost of acquiring the customer.',
    telemetry: { speed: 'High Intent', tag: 'Search', score: 'P01' },
  },
  {
    icon: Share2,
    num: '02',
    title: 'Social & Discovery',
    body: 'Social platforms can reach audiences before they actively search for a solution. We consider social advertising when the product, offer, visual assets, audience behavior, and customer economics support demand generation or conversion through social environments.',
    telemetry: { speed: 'Discovery', tag: 'Creative', score: 'P01' },
  },
  {
    icon: Briefcase,
    num: '03',
    title: 'B2B & Professional Audiences',
    body: 'B2B acquisition involves multiple decision-makers, longer sales cycles, and higher customer values. LinkedIn and other channels are combined with search, remarketing, and landing pages to account for the real buying journey.',
    telemetry: { speed: 'Enterprise', tag: 'ABM', score: 'P02' },
  },
  {
    icon: ShoppingBag,
    num: '04',
    title: 'Ecommerce & Marketplace Demand',
    body: 'Ecommerce campaigns connect advertising with product margin, average order value, purchase frequency, catalog size, and feed quality. A campaign must work with the underlying unit economics, not merely drive volume.',
    telemetry: { speed: 'Unit Margin', tag: 'ROAS', score: 'P01' },
  },
  {
    icon: Bot,
    num: '05',
    title: 'Emerging AI Advertising Channels',
    body: 'New advertising environments create opportunities before they become crowded. We evaluate emerging AI advertising options based on availability, audience relevance, campaign maturity, and commercial fit.',
    telemetry: { speed: 'AI Intent', tag: 'Context', score: 'P02' },
  },
]

export default function BudgetDecisions() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            How We Decide Where Your Ad Budget Goes.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            There is no universal platform mix that works for every business. We evaluate your customers, offer, sales process, geography, competition, budget, conversion economics, and available data before deciding where paid media should be invested.
          </p>
        </div>

        {/* 6-Card Grid (Modality B) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decisionAreas.map((area) => {
            const Icon = area.icon
            return (
              <div
                key={area.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Decision {area.num}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    <AutoLinks currentPath="/services/paid-advertising" allowed={["/services/website-design-development/landing-pages"]}>
                      {area.body}
                    </AutoLinks>
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400" />
                      <span>{area.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400" />
                      <span>{area.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600" />
                      <span>{area.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}

          {/* Interactive Calculator Callout Card as 6th Tile */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-purple-600/40 bg-[#121214] p-8 transition-colors duration-200 hover:border-purple-600/60 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Calculator className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-purple-400">
                  Tool 06
                </span>
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors">
                Simulate Your Ad Spend, Break-Even ROAS &amp; CPA
              </h3>

              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                Before committing marketing capital, run our full-funnel budget simulator. Model Meta, Google Ads Quality Scores, TikTok video retention (VVR), and conversational AI search economics tailored to your unit margins.
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-white/[0.06]">
              <Link
                href="/calculators"
                className="inline-flex w-full items-center justify-between rounded-full border border-purple-600/40 bg-purple-600/10 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-purple-600/20"
              >
                <span>Launch Ads Calculator</span>
                <ArrowRight className="h-3.5 w-3.5 text-purple-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
