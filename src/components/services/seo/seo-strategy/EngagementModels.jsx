'use client'

import React from 'react'
import { Briefcase, Clock, Shuffle, ArrowUpRight, Download, Star, Activity } from 'lucide-react'

const models = [
  {
    title: 'Project-Based Strategy',
    icon: Briefcase,
    speed: '2–4 Wks',
    tag: 'Fixed',
    score: 'Roadmap',
    body: 'A defined engagement audit, roadmap, and a specific deliverable — with a clear start and end point. Suited to businesses that need direction once and can execute independently after.',
  },
  {
    title: 'Fractional Ongoing Advisory',
    icon: Clock,
    speed: 'Ongoing',
    tag: 'Fractional',
    score: 'SLA',
    body: 'Regular, retainer-based strategic guidance without full execution work — closer to having a part-time SEO lead than hiring an agency for hands-on tasks.',
  },
  {
    title: 'Hybrid: Strategy Plus Selective Execution',
    icon: Shuffle,
    speed: 'Sprints',
    tag: 'Hybrid',
    score: 'Sync',
    body: "Strategic direction from us, paired with execution on the specific pieces your internal team can't handle, technical work, for example, while your team owns content.",
  },
  {
    title: 'Full Consulting-to-Execution Transition',
    icon: ArrowUpRight,
    speed: 'Quarterly',
    tag: 'Full-Scope',
    score: 'End-to-End',
    body: 'Starting with strategy and consulting, then transitioning into full execution with us once the roadmap is validated and trust is established.',
  },
]

export default function EngagementModels() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Different Ways to Work With Us.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Strategy and consulting doesn&apos;t fit one single engagement model, so we don&apos;t force one.
          </p>
        </div>

        {/* 4 Models Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {models.map((model, index) => {
            const Icon = model.icon
            return (
              <div
                key={model.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Model 0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {model.body}
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Download className="h-3 w-3 shrink-0 text-zinc-400" />
                      <span>{model.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Star className="h-3 w-3 shrink-0 text-zinc-400" />
                      <span>{model.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Activity className="h-3 w-3 shrink-0 text-purple-600" />
                      <span>{model.score}</span>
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
