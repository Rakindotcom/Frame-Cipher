'use client'

import React from 'react'
import {
  Search,
  Target,
  Layout,
  PenTool,
  MessageSquare,
  Rocket,
} from 'lucide-react'

const phases = [
  {
    title: 'Discovery & Research',
    icon: Search,
    desc: 'We review your offer, audience, traffic source, existing materials, competitors, and conversion goal.',
  },
  {
    title: 'Offer and Message Strategy',
    icon: Target,
    desc: 'We define the core value proposition, supporting benefits, objections, proof, and CTA direction.',
  },
  {
    title: 'Page Structure',
    icon: Layout,
    desc: 'We map the sections and information sequence before writing the complete page.',
  },
  {
    title: 'Copywriting',
    icon: PenTool,
    desc: 'We write the landing page around the agreed strategy, audience, offer, and traffic source.',
  },
  {
    title: 'Review & Revision',
    icon: MessageSquare,
    desc: 'You review the copy and provide feedback. We refine the agreed content within the included revision scope.',
  },
  {
    title: 'Launch & Optimization Support',
    icon: Rocket,
    desc: 'Where included, we can support copy variants and ongoing refinement after launch. Testing setup, analytics implementation, development, and campaign management are scoped separately where required.',
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Our Landing Page Copywriting Process
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, idx) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {phase.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {phase.desc}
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
