'use client'

import React from 'react'
import {
  Target,
  Database,
  Layers,
  Search,
  FileText,
  Presentation,
  TrendingUp,
} from 'lucide-react'

const phases = [
  {
    title: 'Business Goals & KPI Definition',
    icon: Target,
    paragraphs: [
      'We first identify what social media is expected to contribute to the business.',
      'Then we establish the relevant metrics and reporting priorities.',
    ],
  },
  {
    title: 'Data Collection & Tracking Setup',
    icon: Database,
    paragraphs: [
      'We identify the platforms, accounts, available analytics, website tracking, campaign data, and other relevant measurement sources.',
      'Where required data is unavailable, we make that limitation clear rather than filling the gap with assumptions.',
    ],
  },
  {
    title: 'Cross-Platform Data Consolidation',
    icon: Layers,
    paragraphs: [
      'Relevant data is organized into a consistent reporting structure.',
      'Platform-specific differences are preserved where they affect interpretation.',
    ],
  },
  {
    title: 'Analysis & Interpretation',
    icon: Search,
    paragraphs: [
      'We review trends, content, campaigns, audience behavior, community activity, and other relevant signals.',
      'The objective is to explain performance rather than simply repeat it.',
    ],
  },
  {
    title: 'Report Preparation',
    icon: FileText,
    paragraphs: [
      'The findings are organized into a readable monthly report focused on the metrics and insights that matter to your business.',
    ],
  },
  {
    title: 'Walkthrough & Recommendations',
    icon: Presentation,
    paragraphs: [
      'Where included in your plan, we walk through the report and explain the important findings.',
      'Recommendations are tied to the actual data and business goals.',
    ],
  },
  {
    title: 'Ongoing Trend Analysis',
    icon: TrendingUp,
    paragraphs: [
      'Over time, monthly reports create a larger performance history.',
      'That makes it easier to identify recurring patterns rather than making decisions from one isolated month.',
    ],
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
            How Our Monthly Reporting &amp; Analytics Process Works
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

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {phase.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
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
