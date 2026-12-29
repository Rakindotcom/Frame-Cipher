'use client'

import React from 'react'
import {
  Target,
  GitBranch,
  BarChart3,
  MessageSquareQuote,
  Scale,
} from 'lucide-react'

const pillars = [
  {
    num: '01',
    icon: Target,
    title: 'Specific Problems and Context',
    description:
      '“Business growth was difficult” is too broad. A stronger case study explains what the customer was actually experiencing, what was limiting progress, and why a change was needed.',
  },
  {
    num: '02',
    icon: GitBranch,
    title: 'Real Process, Not Just a Result',
    description:
      'A case study that jumps from problem to result leaves an important question unanswered: What actually happened in between? We explain the relevant work, decisions, implementation, and process without turning the case study into an unnecessary technical report.',
  },
  {
    num: '03',
    icon: BarChart3,
    title: 'Verified Metrics and Evidence',
    description:
      'A number needs context. We identify what was measured, what period the result covers, and how the result relates to the work whenever that information is available. We do not manufacture statistics to make a story appear stronger.',
  },
  {
    num: '04',
    icon: MessageSquareQuote,
    title: 'Direct Customer Quotes',
    description:
      'Real customer language can reveal details that polished marketing copy often removes. We preserve useful customer perspective while editing for clarity and readability.',
  },
  {
    num: '05',
    icon: Scale,
    title: 'Honest Scope and Attribution',
    description:
      'A case study should document what the engagement contributed. It should not imply that one project caused every positive change a company experienced. We keep the story specific to the available evidence and the agreed scope.',
  },
]

export default function Credibility() {
  return (
    <section
      id="credibility"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Makes a Case Study Credible
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Good case studies are credible because the story contains enough specific
            evidence for the reader to understand what happened.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {pillar.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {pillar.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
