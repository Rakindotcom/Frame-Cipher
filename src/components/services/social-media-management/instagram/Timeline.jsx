'use client'

import React from 'react'
import { Search, Wrench, RefreshCw } from 'lucide-react'

const phases = [
  {
    number: '01',
    icon: Search,
    title: 'Initial Account Audit',
    paragraphs: [
      'We begin with an account and business review to identify immediate opportunities, content gaps, profile issues, and strategic priorities.',
    ],
  },
  {
    number: '02',
    icon: Wrench,
    title: 'First-Month Setup',
    paragraphs: [
      'The initial strategy, content pillars, calendar, profile improvements, brand direction, and first content batch are developed after discovery and approval.',
      'The first month may require additional setup time if the account needs significant profile work or new content assets.',
    ],
  },
  {
    number: '03',
    icon: RefreshCw,
    title: 'Ongoing Management & Optimization',
    paragraphs: [
      'After initial setup, content production, publishing, community management, reporting, and optimization continue on an agreed monthly cycle.',
      'Instagram performance does not follow a guaranteed timetable. Results can vary based on content, audience, market, account history, offer, competition, and platform changes.',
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
            Instagram Management Timeline
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The exact timeline depends on account condition, content requirements, production scope, access, and approval speed.
          </p>
        </div>

        {/* 3-Column Modality B Timeline Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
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

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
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
