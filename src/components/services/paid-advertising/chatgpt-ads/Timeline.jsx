'use client'

import React from 'react'
import { Search, Layers, Rocket, TrendingUp } from 'lucide-react'

const phases = [
  {
    phase: 'Phase 01',
    icon: Search,
    title: 'Discovery & Readiness',
    body: 'Business, market, offer, tracking, and advertising assessment.',
  },
  {
    phase: 'Phase 02',
    icon: Layers,
    title: 'Campaign Preparation',
    body: 'Account structure, ad groups, context hints, creative, landing-page alignment, and conversion setup.',
  },
  {
    phase: 'Phase 03',
    icon: Rocket,
    title: 'Launch & Initial Learning',
    body: 'Campaign launch, monitoring, and early data collection.',
  },
  {
    phase: 'Phase 04',
    icon: TrendingUp,
    title: 'Optimization',
    body: 'Creative testing, context refinement, budget management, conversion optimization, and reporting.',
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Timeline &amp; Engagement.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            ChatGPT Ads campaign timelines depend on account eligibility, tracking requirements, creative production, campaign complexity, and current platform requirements.
          </p>
        </div>

        {/* 4-Phase Modality B Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {phases.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      {item.phase}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
