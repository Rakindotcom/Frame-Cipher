'use client'

import React from 'react'
import { Wrench, RefreshCw } from 'lucide-react'

const phases = [
  {
    number: '01',
    icon: Wrench,
    title: 'Initial Setup & First Content Batch',
    paragraphs: [
      'Most projects begin with channel review, strategy development, content planning, production, and the first publishing cycle.',
      'For a standard project, the first content batch can typically take around 2–3 weeks, depending on approvals and production requirements.',
    ],
  },
  {
    number: '02',
    icon: RefreshCw,
    title: 'Ongoing Growth & Optimization',
    paragraphs: [
      'The first several months are generally used to establish the publishing system, collect meaningful performance data, identify stronger topics and formats, and refine the strategy.',
      'There is no universal timeline for a specific number of views, subscribers, leads, or rankings. We focus on building the system and using real performance data to improve it.',
    ],
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            YouTube Management Timeline
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            YouTube growth is a longer-term process because content performance depends on your audience, topic, competition, content quality, publishing consistency, and viewer response.
          </p>
        </div>

        {/* 2-Column Modality B Timeline Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {phases.map((phase) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      Phase {phase.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {phase.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
