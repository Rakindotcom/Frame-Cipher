'use client'

import React from 'react'
import { Clock, CalendarDays, RefreshCw } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const timelineCards = [
  {
    number: '01',
    icon: Clock,
    title: 'Initial Audit & Calendar Framework',
    body: 'An initial cross-platform audit and content calendar framework typically takes one to two weeks, depending on the number of platforms, complexity of the business, available information, and agreed scope.',
  },
  {
    number: '02',
    icon: CalendarDays,
    title: 'Monthly Planning Cycle',
    body: 'Ongoing planning follows an agreed cycle, commonly monthly for active social media management. Larger campaigns, multiple markets, complex approval processes, or extensive content requirements may require additional planning time.',
  },
  {
    number: '03',
    icon: RefreshCw,
    title: 'A Working System That Evolves',
    body: 'The calendar is treated as a working system rather than a document that becomes outdated after the first month.',
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Timeline &amp; Planning Cycle
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Timeline
            </PosterButton>
          </div>
        </div>

        {/* 3-Column Modality B Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {timelineCards.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.number}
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
                      Phase {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
