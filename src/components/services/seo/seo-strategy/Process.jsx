'use client'

import React from 'react'
import {
  Compass,
  Search,
  MapPin,
  Presentation,
  CheckCircle2,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Compass,
    speed: 'Days 1–3',
    tag: 'Discovery',
    score: 'Alignment',
    title: 'Initial Discovery',
    description:
      'We review your commercial business goals, current SEO performance benchmarks, internal developer/writer team capacity, and existing technical constraints before proposing any solutions.',
  },
  {
    step: '02',
    icon: Search,
    speed: 'Days 4–7',
    tag: 'Diagnostics',
    score: 'SERP Audit',
    title: 'Audit & Assessment',
    description:
      'An empirical technical, content architecture, and competitor SERP review to uncover where you genuinely stand right now and where high-intent ranking opportunities remain untapped.',
  },
  {
    step: '03',
    icon: MapPin,
    speed: 'Days 8–10',
    tag: 'Roadmap',
    score: 'RICE Scored',
    title: 'Roadmap Development',
    description:
      'A prioritized, resource-realistic growth blueprint built specifically around what your team can execute across a clear 30/60/90-day trajectory.',
  },
  {
    step: '04',
    icon: Presentation,
    speed: 'Days 11–12',
    tag: 'Walkthrough',
    score: 'Team Briefed',
    title: 'Strategy Walkthrough',
    description:
      'We present the roadmap directly to your marketing leads and engineering teams, resolving edge cases, clarifying prioritization logic, and tailoring items based on your feedback.',
  },
  {
    step: '05',
    icon: CheckCircle2,
    speed: 'Day 14+',
    tag: 'Handoff',
    score: 'Active SLA',
    title: 'Ongoing Advisory or Handoff',
    description:
      'Continued fractional strategic oversight and quarterly reviews if you want executive guidance, or a clean, documented handoff to your internal team if that fits your workflow better.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            How We Approach SEO Strategy &amp; Consulting.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Understanding your actual operating situation and constraints always comes before prescribing technical recommendations or content initiatives.
          </p>
        </div>

        {/* 5-Step Process Sequence in Responsive Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, idx) => {
            const Icon = s.icon
            const isLast = idx === steps.length - 1
            return (
              <div
                key={s.step}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent ${
                  isLast ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Phase {s.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {s.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {s.description}
                  </p>
                </div>

                {/* Modality B Roadmap SLA Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{s.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{s.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{s.score}</span>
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
