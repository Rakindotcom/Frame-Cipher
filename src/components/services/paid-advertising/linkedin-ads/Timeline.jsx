'use client'

import React from 'react'
import { Search, Layers, Rocket, TrendingUp } from 'lucide-react'

const timelineStages = [
  {
    step: '01',
    icon: Search,
    period: 'Days 1–4',
    title: 'Discovery & Infrastructure Review',
    body: [
      'Business, ICP, buying committee, account structure, conversion goals, and tracking review.',
    ],
  },
  {
    step: '02',
    icon: Layers,
    period: 'Week 1',
    title: 'Research & Asset Strategy',
    body: [
      'Audience research, campaign strategy, creative direction, Lead Gen Forms, and tracking setup.',
    ],
  },
  {
    step: '03',
    icon: Rocket,
    period: 'Week 2',
    title: 'Build, QA & Launch',
    body: [
      'Campaign build, review, launch, and initial delivery validation.',
    ],
  },
  {
    step: '04',
    icon: TrendingUp,
    period: 'Weeks 3–6 & Beyond',
    title: 'Optimization & Sales Feedback',
    body: [
      'Audience refinement, creative testing, budget optimization, retargeting, lead-quality review, and sales feedback.',
    ],
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            LinkedIn Ads Management Timeline.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            LinkedIn campaign timelines depend on account condition, audience size, creative requirements, tracking setup, approval time, and sales-cycle complexity. B2B campaigns can require longer observation periods because the first lead is not necessarily the final business outcome—where CRM or qualified-lead data is available, we give campaigns the deliberate incubation period required to gather statistically significant commercial signals.
          </p>
        </div>

        {/* 4 Chronological Phase Cards Grid (Terminates cleanly) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {timelineStages.map((stage) => {
            const Icon = stage.icon
            return (
              <div
                key={stage.step}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      Stage {stage.step} · {stage.period}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-medium text-white">
                    {stage.title}
                  </h3>
                  {stage.body.map((p, pIdx) => (
                    <p key={pIdx} className="text-sm font-normal text-zinc-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
