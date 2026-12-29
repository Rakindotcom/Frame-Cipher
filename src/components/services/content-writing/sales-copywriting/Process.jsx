'use client'

import React from 'react'
import {
  Search,
  Target,
  Layout,
  PenTool,
  MessageSquare,
  Send,
  BarChart3,
} from 'lucide-react'

const phases = [
  {
    title: 'Offer & Audience Research',
    icon: Search,
    desc: 'We review the offer, target audience, existing messaging, available proof, competitors, and buying context.',
  },
  {
    title: 'Argument Strategy',
    icon: Target,
    desc: 'We map the central case before drafting. This establishes the problem, stakes, solution, proof, objections, offer, and CTA.',
  },
  {
    title: 'Copy Structure',
    icon: Layout,
    desc: 'The argument is translated into the format required for the project. A sales page, proposal, pitch deck, and VSL each need different presentation and pacing.',
  },
  {
    title: 'Drafting & Refinement',
    icon: PenTool,
    desc: 'We write the first complete version and refine the language for clarity, specificity, flow, and consistency.',
  },
  {
    title: 'Client Review',
    icon: MessageSquare,
    desc: 'You review the draft against your business knowledge and offer details. Required factual corrections and agreed revisions are incorporated during the revision stage.',
  },
  {
    title: 'Final Delivery',
    icon: Send,
    desc: 'The final copy is delivered in the agreed format and prepared for implementation, presentation, publication, or production.',
  },
  {
    title: 'Performance Feedback',
    icon: BarChart3,
    desc: 'Where performance data is available, future copy can be refined using actual customer and campaign feedback. Copy is only one part of the result, so performance analysis considers the offer, audience, traffic, pricing, page experience, and other relevant factors too.',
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
            Our Sales Copywriting Process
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
