'use client'

import React from 'react'
import {
  MessagesSquare,
  SearchCheck,
  Target,
  Compass,
  Code,
  Layers,
  BarChart3,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const processSteps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Business & Search Discovery',
    description: 'We learn about your business, customers, products or services, target market, competitors, website setup, and existing marketing activity. This gives the SEO strategy the context it needs.',
    telemetry: { speed: 'Week 1', tag: 'Discovery', score: 'P0' },
  },
  {
    number: '02',
    icon: SearchCheck,
    title: 'Technical & SEO Audit',
    description: 'We review the website to identify technical, on-page, content, authority, and visibility issues. Findings are prioritized according to impact, urgency, business value, and implementation difficulty.',
    telemetry: { speed: 'Week 2', tag: 'Diagnosis', score: 'P0' },
  },
  {
    number: '03',
    icon: Target,
    title: 'Competitor & Keyword Analysis',
    description: 'We identify important searches, ranking pages, search intent, competitor strategies, and content gaps relevant to your market.',
    telemetry: { speed: 'Week 3', tag: 'SERP Map', score: 'P0' },
  },
  {
    number: '04',
    icon: Compass,
    title: 'SEO Roadmap & Priority Setting',
    description: 'We turn the findings into a practical roadmap covering the areas that require attention. Depending on the project, this can include technical fixes, page optimization, content work, internal linking, authority building, local SEO, ecommerce improvements, and AI search optimization.',
    telemetry: { speed: 'Week 4', tag: 'Milestones', score: 'P0' },
  },
  {
    number: '05',
    icon: Code,
    title: 'Technical & On-Page Execution',
    description: 'Approved recommendations are implemented across the website. This may include technical fixes, metadata, structured data, internal links, redirects, content improvements, and other SEO changes.',
    telemetry: { speed: 'Sprint 1-2', tag: 'Production', score: 'P0' },
  },
  {
    number: '06',
    icon: Layers,
    title: 'Content & Authority Building',
    description: 'We create, optimize, refresh, and expand content where needed while pursuing relevant authority-building opportunities. The focus is on search intent and business value rather than publishing content simply to increase page count.',
    telemetry: { speed: 'Continuous', tag: 'Editorial', score: 'P1' },
  },
  {
    number: '07',
    icon: BarChart3,
    title: 'Reporting & Continuous Optimization',
    description: 'SEO is monitored after implementation. We review performance, investigate problems, identify new opportunities, and adjust priorities according to the evidence available.',
    telemetry: { speed: 'Monthly SLA', tag: 'Telemetry', score: 'Active' },
  },
]

export default function Process() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Pure Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Our SEO Process.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We begin by understanding your business and search landscape before deciding what should change.
          </p>
        </div>

        {/* 7 Modality B Step Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {processSteps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      STEP_{step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg md:text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Protocol">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{step.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Domain">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{step.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Severity">
                      <Activity className="h-3.5 w-3.5 text-purple-600" />
                      <span>{step.telemetry.score}</span>
                    </span>
                  </div>

                  <span
                    className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                    aria-hidden="true"
                  >
                    &gt;_
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
