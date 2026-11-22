'use client'

import React from 'react'
import { Users2, ShieldCheck, Globe, Sparkles, Download, Star, Activity } from 'lucide-react'

const differences = [
  {
    step: '01',
    icon: Users2,
    speed: 'In-House',
    tag: 'Practitioners',
    score: 'Zero Subcontract',
    title: 'One In-House Team',
    description:
      'Strategy advice comes directly from practitioners who also execute the work themselves—not junior account managers or abstract slide deck consultants disconnected from what implementation actually takes in code and content.',
  },
  {
    step: '02',
    icon: ShieldCheck,
    speed: 'Realistic',
    tag: 'Pragmatic',
    score: 'Resource-Fit',
    title: "Honest About What's Realistic",
    description:
      "We never hand over a theoretical playbook that assumes resources you've told us you don't have. Every roadmap is calibrated around your verified internal capacity, developer backlog, and realistic business timelines.",
  },
  {
    step: '03',
    icon: Globe,
    speed: 'Dual-Market',
    tag: 'Global/Local',
    score: '20+ Countries',
    title: 'Local & International Strategic Experience',
    description:
      'Headquartered in Dhaka with active client advisory footprints across Bangladesh, the US, UK, Australia, Canada, and the UAE. We understand both local Bangladeshi market economics and Tier-1 international competition.',
  },
  {
    step: '04',
    icon: Sparkles,
    speed: 'Objective',
    tag: 'Consultative',
    score: 'Zero Pressure',
    title: 'No Pressure Toward Full Execution',
    description:
      "Strategy is a genuine, standalone service here—never an aggressive top-of-funnel sales pitch designed to force you into an oversized execution retainer that your team never asked for or needed.",
  },
]

export default function WhyDifferent() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Why We&apos;re Different for SEO Strategy.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Strategic SEO advice only delivers ROI when it genuinely respects the internal team and real-world operational constraints tasked with executing it.
          </p>
        </div>

        {/* 2x2 Grid of Differentiator Surface Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {differences.map((diff) => {
            const Icon = diff.icon
            return (
              <div
                key={diff.step}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Pillar {diff.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {diff.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {diff.description}
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{diff.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{diff.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{diff.score}</span>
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
