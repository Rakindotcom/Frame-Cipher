'use client'

import React from 'react'
import {
  Search,
  Compass,
  PenTool,
  Send,
  TrendingUp,
  RefreshCw,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Social Audit',
    icon: Search,
    body: 'We review your existing profiles, content, audience, engagement, platform mix, and overall social presence. The audit helps identify strengths, gaps, and opportunities before we build the management plan.',
    telemetry: { speed: 'Days 1–3', tag: 'Discovery', score: 'P0 Audit' },
  },
  {
    number: '02',
    title: 'Strategy & Content Planning',
    icon: Compass,
    body: 'We develop your platform mix, content pillars, posting approach, campaign priorities, and monthly content calendar around your business goals.',
    telemetry: { speed: 'Week 1', tag: 'Pillar Mapping', score: 'Roadmap' },
  },
  {
    number: '03',
    title: 'Creation & Approval',
    icon: PenTool,
    body: 'Our team creates the agreed content and prepares it for your review. Nothing is published under your brand without the approval process defined for your engagement.',
    telemetry: { speed: 'Continuous', tag: 'Client Sign-off', score: '100% Owned' },
  },
  {
    number: '04',
    title: 'Publishing & Community Management',
    icon: Send,
    body: 'Approved content is scheduled and published across the selected platforms. We also monitor comments, messages, mentions, and other relevant interactions according to your plan.',
    telemetry: { speed: 'Live Ops', tag: 'Daily Care', score: 'Zero Lag' },
  },
  {
    number: '05',
    title: 'Reporting & Optimization',
    icon: TrendingUp,
    body: 'At the end of each reporting cycle, we review performance and identify what should continue, change, or be tested next. Your strategy evolves based on actual performance rather than assumptions.',
    telemetry: { speed: 'Monthly SLA', tag: 'Performance', score: 'Data Driven' },
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Social Media Management Process.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A structured management process rather than a monthly content drop, so the strategy can improve cycle after cycle.
          </p>
        </div>

        {/* 5-Step Process + Continuous Evolution Grid (Directives 20 & 22) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Phase {step.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {step.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{step.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{step.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{step.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}

          {/* Continuous Evolution Card (Phase 06) */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4">
                <RefreshCw
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:rotate-180"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs tabular-nums text-zinc-500">
                  Phase 06
                </span>
              </div>

              <h3 className="font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                Data-Led Iteration
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                Your strategy evolves based on actual performance rather than assumptions. Every reporting cycle explains what should continue, what should change, and what should be tested next.
              </p>
            </div>

            {/* Modality B Telemetry Footer */}
            <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
              <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                  <span>Iterative Sprint</span>
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                  <span>Transparent</span>
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                  <span>Always On</span>
                </span>
              </div>
              <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0">
                &gt;_
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
