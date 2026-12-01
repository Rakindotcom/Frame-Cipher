'use client'

import React from 'react'
import { Search, Layers, Rocket, TrendingUp } from 'lucide-react'

const timelineStages = [
  {
    step: '01',
    icon: Search,
    period: 'Days 1–3',
    title: 'Audit & Diagnostic Review',
    body: 'Business model, ad account health, audience assets, creative history, value proposition, and Meta Pixel / CAPI event tracking review.',
    deliverable: 'Account Audit & Creative Strategy Baseline',
  },
  {
    step: '02',
    icon: Layers,
    period: 'Week 1',
    title: 'Campaign Architecture & Creative Build',
    body: 'Campaign structure design (Advantage+ / Manual), audience research and lookalike generation, ad creative variations (Reels, Carousels, Static), and pre-launch QA.',
    deliverable: 'Creative Matrix & Technical CAPI Verification',
  },
  {
    step: '03',
    icon: Rocket,
    period: 'Week 2',
    title: 'Staged Launch & Telemetry Validation',
    body: 'Campaign launch, delivery signal validation, initial click-through and hook rate analysis, audience overlap monitoring, and early budget calibration.',
    deliverable: 'Delivery Verification & Early Signal Pruning',
  },
  {
    step: '04',
    icon: TrendingUp,
    period: 'Weeks 3–4 & Beyond',
    title: 'Creative Testing & Conversion Scaling',
    body: 'Iterative creative testing (new hooks, angles, formats), audience refinement, Advantage+ budget scaling, multi-touch retargeting rollout, and executive reporting.',
    deliverable: 'Bi-Weekly/Monthly Performance & ROAS Reports',
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (Learning Phase context folded cleanly into intro — zero bottom note box) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Meta Ads Management Timeline.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Meta Ads timelines vary based on account condition, campaign complexity, creative requirements, tracking setup, and approval time. The amount of time needed to reach useful performance signals varies by campaign objective, conversion volume, spend level, audience size, and sales cycle. We therefore avoid promising a universal &ldquo;results in seven days&rdquo; timeline. Meta&apos;s machine learning delivery algorithms require approximately 50 conversion events per ad set within a 7-day window to exit the &ldquo;Learning Phase&rdquo; and achieve optimal delivery stability, so we structure campaigns and ad set consolidation to exit learning cleanly without spend fragmentation.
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
                      Phase {stage.step} · {stage.period}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-medium text-white">
                    {stage.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                    {stage.body}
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
