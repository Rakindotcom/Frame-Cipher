'use client'

import React from 'react'
import {
  Clock,
  Calendar,
  LineChart,
  TrendingUp,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const timelineStages = [
  {
    step: '01',
    phase: 'WEEKS 1–2',
    badge: 'PHASE 01',
    title: 'Campaign Planning & Setup',
    body: 'Approximately 1–2 weeks, depending on platform mix, creative, tracking access, landing-page requirements, and approval cycles.',
    icon: Calendar,
    deliverables: [
      'Platform mix & tracking access configuration',
      'Creative & landing-page alignment',
      'Campaign architecture & approval cycles',
    ],
    telemetry: {
      speed: '1–2 Weeks',
      tag: 'Setup Sprint',
      score: 'P0 Ready',
    },
  },
  {
    step: '02',
    phase: 'WEEKS 3–4',
    badge: 'PHASE 02',
    title: 'Initial Optimization',
    body: 'Typically begins immediately after launch and becomes more informed as conversion data accumulates.',
    icon: LineChart,
    deliverables: [
      'Early conversion data accumulation',
      'Search query & placement pruning',
      'Audience & bid strategy calibration',
    ],
    telemetry: {
      speed: 'Day 14+',
      tag: 'Tuning Sprint',
      score: 'Data Flow',
    },
  },
  {
    step: '03',
    phase: 'MONTH 2+',
    badge: 'PHASE 03',
    title: 'Ongoing Management',
    body: 'Continues throughout the engagement, with testing, optimization, reporting, and budget decisions based on campaign performance.',
    icon: TrendingUp,
    deliverables: [
      'Systematic multivariate testing',
      'Budget scaling & efficiency decisions',
      'Transparent performance reporting',
    ],
    telemetry: {
      speed: 'Month 2+',
      tag: 'Scaling Ops',
      score: 'Active ROAS',
    },
  },
]

const governanceMetrics = [
  { label: 'Setup SLA', value: '7–14 Days to Live' },
  { label: 'Initial Review', value: 'Day 14 Benchmark' },
  { label: 'Optimization Cadence', value: 'Bi-Weekly Iteration' },
  { label: 'Reporting Sprint', value: 'Monthly Executive Review' },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Paid Advertising Timeline.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Paid advertising can launch much faster than SEO, but meaningful optimization still requires enough data to make reliable decisions. A typical engagement may follow this pattern.
          </p>
        </div>

        {/* 2-Column Layout: Left Narrative + Right Chronological Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="group relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div className="flex items-center justify-between">
                <Clock className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                <span className="font-mono text-xs tabular-nums text-zinc-500 uppercase tracking-wider">
                  Timeline SLA
                </span>
              </div>

              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                  Early Traffic vs Validated Economics
                </h3>
                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  Early clicks and traffic can appear soon after launch. That does not automatically mean the campaign has proven its economics.
                </p>
                <p className="mt-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  We focus on gathering enough relevant data to make better decisions rather than declaring success or failure from the first few days of activity.
                </p>
              </div>

              {/* Structured Governance Metric Rows */}
              <div className="space-y-2.5 pt-4 border-t border-white/[0.06]">
                {governanceMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-xl bg-white/[0.02] border border-white/[0.04] px-4 py-2.5"
                  >
                    <span className="font-mono text-xs text-zinc-400">{metric.label}</span>
                    <span className="font-mono text-xs font-semibold text-white">{metric.value}</span>
                  </div>
                ))}
              </div>

              {/* Telemetry Footer */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                    <span>SLA Model</span>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                    <span>Bi-Weekly</span>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                    <span>100% Active</span>
                  </span>
                </div>
                <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                  &gt;_
                </span>
              </div>
            </div>
          </div>

          {/* Right Chronological Cards */}
          <div className="lg:col-span-7 relative">
            {/* Connected Stepper Line */}
            <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-purple-600 via-purple-600/40 to-white/[0.08] hidden sm:block" />

            <div className="space-y-6">
              {timelineStages.map((stage) => {
                const Icon = stage.icon
                return (
                  <div
                    key={stage.step}
                    className="group relative sm:pl-16"
                  >
                    {/* Step Node Marker */}
                    <div className="absolute left-3.5 top-8 -translate-x-1/2 hidden sm:flex h-5 w-5 items-center justify-center rounded-full border border-purple-500/50 bg-[#09090B] group-hover:border-purple-400 transition-colors">
                      <span className="h-2 w-2 rounded-full bg-purple-600 group-hover:scale-125 transition-transform" />
                    </div>

                    {/* Elevated Card */}
                    <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className="h-6 w-6 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                            {stage.phase}
                          </span>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-zinc-500">
                          {stage.badge}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                        {stage.title}
                      </h3>

                      <p className="text-sm font-normal leading-relaxed text-zinc-300">
                        {stage.body}
                      </p>

                      {/* Deliverable Checkpoints */}
                      <div className="pt-2 space-y-2">
                        {stage.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Modality B Telemetry Footer (§20 Anti-Breakdown) */}
                      <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                        <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                          <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                            <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                            <span>{stage.telemetry.speed}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                            <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                            <span>{stage.telemetry.tag}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                            <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                            <span>{stage.telemetry.score}</span>
                          </span>
                        </div>
                        <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                          &gt;_
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
