'use client'

import React from 'react'
import { Target, Network, Scissors, GitBranch, RefreshCw } from 'lucide-react'

const reasons = [
  {
    num: '01',
    icon: Target,
    title: 'Stop Publishing Without a Clear Purpose',
    description:
      'When every topic is chosen independently, content can become a collection of disconnected pieces. A strategy gives each piece a defined role.',
  },
  {
    num: '02',
    icon: Network,
    title: 'Build Topic Authority Instead of Random Coverage',
    description:
      'Related content can be organized around meaningful pillars and supporting topics. This creates a more coherent body of knowledge than publishing unrelated articles whenever a new idea appears.',
  },
  {
    num: '03',
    icon: Scissors,
    title: 'Reduce Content Overlap and Wasted Effort',
    description:
      'Multiple pages targeting similar subjects can create unnecessary competition and dilute your production effort. An audit and topic architecture can identify those overlaps before you continue producing more of them.',
  },
  {
    num: '04',
    icon: GitBranch,
    title: 'Connect Content to the Buyer Journey',
    description:
      'Not every visitor needs the same information. Some need education. Some are comparing solutions. Others are ready to evaluate a provider. A strategic content plan accounts for those different needs.',
  },
  {
    num: '05',
    icon: RefreshCw,
    title: 'Make Existing Content Work Harder',
    description:
      'New content is not always the first answer. Refreshing, expanding, consolidating, or repositioning existing content can sometimes make better use of the assets you already have.',
  },
]

export default function WhyItMatters() {
  return (
    <section
      id="why-it-matters"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Your Business Needs a Content Strategy
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
