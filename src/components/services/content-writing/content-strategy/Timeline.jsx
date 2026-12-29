'use client'

import React from 'react'
import { Clock, Layers, RefreshCw } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const phases = [
  {
    num: '01',
    icon: Clock,
    title: 'Content Audit',
    duration: '1–2 weeks',
    description:
      'Assessment of your existing content library, performance signals, content gaps, overlaps, and refresh opportunities.',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Full Strategy Development',
    duration: '1–2 additional weeks',
    description:
      'Audience research, topic cluster architecture, prioritized roadmap, briefs, editorial calendar, and measurement framework.',
  },
  {
    num: '03',
    icon: RefreshCw,
    title: 'Strategy Review & Ongoing Support',
    duration: 'Agreed schedule',
    description:
      'Every strategy includes a review opportunity so you can ask questions, clarify priorities, and provide feedback before execution begins. For ongoing engagements, strategy can be refined as performance data and business priorities change.',
  },
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Timeline, Revisions &amp; Ongoing Support
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            The timeline depends on the size of your existing content library and the
            depth of research required. A larger website, multiple markets, or a complex
            content operation may require additional time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {phases.map((phase) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.num}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-purple-400 tabular-nums">
                    {phase.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {phase.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {phase.description}
                </p>
              </article>
            )
          })}
        </div>

        <div className="mt-10">
          <PosterButton href="/contact" variant="primary">
            Discuss Your Timeline
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
