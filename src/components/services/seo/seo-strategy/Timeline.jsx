'use client'

import React from 'react'
import { Clock, Calendar, Users, Check, Download, Star, Activity } from 'lucide-react'

const timelines = [
  {
    phase: '01',
    icon: Clock,
    timeframe: 'Within 2 Weeks',
    speed: 'Days 1–14',
    tag: 'Sprint',
    score: 'Roadmap Ready',
    title: 'Single Strategy Sprint',
    description:
      'A standalone strategy session or Audit-to-Roadmap package typically wraps within 2 weeks of kick-off—spanning stakeholder discovery, competitive deep-dive, roadmap drafting, and the live executive walkthrough session.',
  },
  {
    phase: '02',
    icon: Calendar,
    timeframe: 'Month-to-Month or Quarterly',
    speed: 'Ongoing SLA',
    tag: 'Fractional',
    score: 'Executive Sync',
    title: 'Fractional Advisory & Leadership',
    description:
      'Ongoing advisory engagements run on a flexible month-to-month or quarterly cadence with regular check-ins, sprint calibrations, and algorithm update guidance rather than an arbitrary locked end date.',
  },
  {
    phase: '03',
    icon: Users,
    timeframe: 'Custom Scoped (2–6 Weeks)',
    speed: '2–6 Weeks',
    tag: 'Enablement',
    score: 'SOP Certified',
    title: 'Team Training & Enablement',
    description:
      'Training timelines vary based on how much internal capability needs to be established and how many department members are participating. Scoped individually based on your team’s verified baseline.',
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Timeline &amp; Engagement Duration.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Strategy engagements take distinct operational shapes, so timelines depend directly on whether you need a single roadmap sprint, ongoing fractional advisory, or team enablement.
          </p>
        </div>

        {/* 3-Column Timeline Surface Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {timelines.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.phase}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Timeline 0{item.phase}
                    </span>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                    <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" strokeWidth={2.5} />
                    <span>{item.timeframe}</span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                {/* Modality B Roadmap SLA Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{item.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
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
