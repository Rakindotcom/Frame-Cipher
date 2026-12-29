'use client'

import React from 'react'
import {
  Compass,
  Search,
  Users,
  Network,
  Calendar,
  BarChart3,
} from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Compass,
    title: 'Discovery & Business Goal Alignment',
    description:
      'We start by understanding your business, offers, audience, market, competitors, and content goals. We identify what content needs to contribute to the wider business plan.',
  },
  {
    num: '02',
    icon: Search,
    title: 'Content Audit & Performance Review',
    description:
      'We assess your existing content to understand what is already working and where your biggest weaknesses and opportunities exist.',
  },
  {
    num: '03',
    icon: Users,
    title: 'Audience, Search & Competitor Research',
    description:
      'We study audience needs, search intent, competitive coverage, content gaps, and relevant topic opportunities.',
  },
  {
    num: '04',
    icon: Network,
    title: 'Topic Architecture & Priority Mapping',
    description:
      'We organize opportunities into pillars, clusters, page types, buyer stages, and priority levels. This is where the strategy becomes a structured content system.',
  },
  {
    num: '05',
    icon: Calendar,
    title: 'Briefs, Calendar & Distribution Planning',
    description:
      'We turn the strategy into practical execution materials. Depending on scope, this includes content briefs, editorial calendars, internal-linking recommendations, distribution ideas, and repurposing opportunities.',
  },
  {
    num: '06',
    icon: BarChart3,
    title: 'Measurement, Review & Refinement',
    description:
      'After execution begins, performance data helps determine what should be improved, expanded, refreshed, or deprioritized. Content strategy should respond to evidence rather than remain fixed forever.',
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Build Your Content Strategy
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    Step {step.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {step.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
