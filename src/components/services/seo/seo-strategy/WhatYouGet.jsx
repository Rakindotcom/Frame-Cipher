'use client'

import React from 'react'
import {
  Compass,
  UserCheck,
  FileCheck2,
  GraduationCap,
  RefreshCw,
  Sliders,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const deliverables = [
  {
    number: '01',
    icon: Compass,
    speed: '14-Day',
    tag: 'Roadmap',
    score: '100%',
    title: 'SEO Strategy Development',
    description:
      'A custom, sequenced roadmap built around your verified business targets, internal bandwidth, and commercial focus—never an abstract best-practices template.',
  },
  {
    number: '02',
    icon: UserCheck,
    speed: 'Bi-Weekly',
    tag: 'Fractional',
    score: 'SLA',
    title: 'Fractional SEO Leadership',
    description:
      'Ongoing high-level strategic oversight and team direction without the excessive overhead, equity, or commitment of a full-time in-house executive hire.',
  },
  {
    number: '03',
    icon: FileCheck2,
    speed: '7-Day',
    tag: 'Audit Plan',
    score: 'RICE',
    title: 'Audit-to-Roadmap Translation',
    description:
      'Raw diagnostic findings and crawl errors transformed into a prioritized, resourced, and practically executable 30/60/90-day action plan.',
  },
  {
    number: '04',
    icon: GraduationCap,
    speed: 'Workshop',
    tag: 'Enablement',
    score: 'Ready',
    title: 'Team Training & Enablement',
    description:
      'Hands-on workshops, custom SOP documentation, and workflow guardrails that build enduring internal competence rather than indefinite agency dependence.',
  },
  {
    number: '05',
    icon: RefreshCw,
    speed: 'Quarterly',
    tag: 'Advisory',
    score: 'SLA',
    title: 'Ongoing Strategic Advisory',
    description:
      'Structured quarterly reviews and ad-hoc strategy consulting to ensure your roadmap continually adapts as algorithms evolve and business goals expand.',
  },
  {
    number: '06',
    icon: Sliders,
    speed: 'Custom',
    tag: 'Fit',
    score: 'Full',
    title: 'Flexible Engagement Models',
    description:
      'Project-based roadmap creation, fractional monthly advisory, hybrid collaborative sprints, or full transition to execution—shaped to your exact needs.',
  },
]

export default function WhatYouGet() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            What You Get With Framecipher SEO Strategy.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Every consulting engagement is engineered so your internal developers, content creators, and leadership walk away with unambiguous direction they can actually act on.
          </p>
        </div>

        {/* 3-Column Grid of Deliverable Surface Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Deliverable {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 sm:gap-2.5 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 shrink-0 text-zinc-400" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 shrink-0 text-zinc-400" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 shrink-0 text-purple-600" />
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
