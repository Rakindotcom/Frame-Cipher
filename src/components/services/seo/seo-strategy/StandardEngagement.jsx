'use client'

import React from 'react'
import { Check } from 'lucide-react'

const phases = [
  {
    phase: '01',
    label: 'Discovery',
    items: [
      'Business Goal & Revenue Target Review',
      'Current Organic Performance Assessment',
      'Internal Team Capacity & Dev Review',
      'Scope & Engagement Model Definition',
    ],
  },
  {
    phase: '02',
    label: 'Strategy Development',
    items: [
      'Competitive Landscape & SERP Assessment',
      'Resource-Realistic Roadmapping',
      'Impact vs. Feasibility Priority Sequencing',
      'Written Strategy & Architectural Documentation',
    ],
  },
  {
    phase: '03',
    label: 'Delivery & Handoff',
    items: [
      'Live Strategy Walkthrough Video Session',
      'Two-Week Follow-Up Asynchronous Q&A',
      'Execution Planning & Workflow Setup (if applicable)',
    ],
  },
  {
    phase: '04',
    label: 'Ongoing (Where Applicable)',
    items: [
      'Quarterly In-Depth Strategy Reviews',
      'Google Core Algorithm Update Guidance',
      'Performance-Based Roadmap Adjustment',
      'New SERP & Competitor Opportunity Identification',
    ],
  },
]

export default function StandardEngagement() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Standard for Every SEO Strategy Engagement.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            These rigorous quality steps are permanently part of how Framecipher works, regardless of which engagement tier or model you select.
          </p>
        </div>

        {/* 4-Phase Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((group) => (
            <div
              key={group.phase}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Phase {group.phase}
                </span>

                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white border-b border-white/[0.08] pb-4">
                  {group.label}
                </h3>

                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-zinc-300">
                  {group.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
