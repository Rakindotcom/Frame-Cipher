'use client'

import React from 'react'
import { Check, Compass, Sliders, Sparkles, Activity, Layout, TrendingUp } from 'lucide-react'

const includedItems = [
  {
    num: '01',
    icon: Compass,
    title: 'Strategy & Media Planning',
    body: 'A paid media plan built around your business model, customers, markets, goals, budget, and conversion economics.',
  },
  {
    num: '02',
    icon: Sliders,
    title: 'Campaign Management',
    body: 'Campaign setup, structure, targeting, budgeting, optimization, and ongoing account management based on the agreed scope.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Creative & Testing',
    body: 'Ad concepts, messaging, creative coordination, and structured testing designed around platform context and audience behavior.',
  },
  {
    num: '04',
    icon: Activity,
    title: 'Tracking & Attribution',
    body: 'Conversion measurement configured around the actions that matter to your business, with reporting designed to connect advertising activity to actual outcomes.',
  },
  {
    num: '05',
    icon: Layout,
    title: 'Landing Page Alignment',
    body: 'Review and coordination between the ad, offer, landing page, form, checkout, or other conversion path so post-click performance is not ignored.',
  },
  {
    num: '06',
    icon: TrendingUp,
    title: 'Reporting & Optimization',
    body: 'Regular performance reporting that explains what your advertising produced, what changed, what needs attention, and where the next opportunity lies.',
  },
]

export default function Included() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            What You Get With Framecipher.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Every paid advertising engagement is different. The actual scope depends on your platform mix, number of campaigns, creative requirements, tracking needs, landing-page work, and market coverage.
          </p>
        </div>

        {/* 6-Card Deliverables Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {includedItems.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#151518]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      DELIVERABLE {item.num}
                    </span>
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                {/* Telemetry Token Anti-Breakdown Guardrail */}
                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 overflow-hidden">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Check className="h-3.5 w-3.5 text-purple-600" /> Standard
                    </span>
                    <span className="text-zinc-600">/</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      Verified
                    </span>
                  </div>
                  <div className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
