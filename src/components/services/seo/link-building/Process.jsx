'use client'

import React from 'react'
import {
  SearchCode,
  Target,
  Compass,
  ListFilter,
  Send,
  CheckCircle2,
  BarChart3,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: SearchCode,
    title: 'Backlink Audit & Baseline',
    description:
      'We review your current backlink profile (referring domains, top linked pages, linking site relevance, anchor text, lost backlinks, and existing relationships). We cross-reference Google Search Console reports to map competitor gaps and risk areas before any outreach begins.',
    telemetry: { speed: 'Week 1', tag: 'Audit', score: 'P0' },
  },
  {
    number: '02',
    icon: Target,
    title: 'Strategy & Target Selection',
    description:
      'We turn the audit into a campaign strategy: deciding which link opportunities matter most, which pages deserve authority, which outreach methods fit the industry, and which content assets need development, tailored to your actual business.',
    telemetry: { speed: 'Week 2', tag: 'Strategy', score: 'P0' },
  },
  {
    number: '03',
    icon: Compass,
    title: 'Target Page & Link Destination Strategy',
    description:
      'Not every backlink should point to the homepage. We map links to suitable destinations (service page, research asset, guide, product or category page) based on topic, content strength, and commercial importance.',
    telemetry: { speed: 'Week 2', tag: 'Mapping', score: 'P0' },
  },
  {
    number: '04',
    icon: ListFilter,
    title: 'Prospecting & Publisher Vetting',
    description:
      'We build and vet a prospect list against strict criteria: topic relevance, publication quality, audience fit, organic visibility, geographic alignment, content standards, and outbound-link behavior to avoid unsuitable websites.',
    telemetry: { speed: 'Week 3', tag: 'Prospecting', score: 'P0' },
  },
  {
    number: '05',
    icon: Send,
    title: 'Outreach & Content Development',
    description:
      'Direct human outreach begins: editorial pitches, guest-content proposals, resource outreach, broken-link replacement, brand-mention requests, and digital PR. Content is written around the publisher and audience, not forced templates.',
    telemetry: { speed: 'Sprint 1', tag: 'Outreach', score: 'P0' },
  },
  {
    number: '06',
    icon: CheckCircle2,
    title: 'Placement Verification',
    description:
      'A successful conversation is not a placement. We verify that the intended page is live, the link points to the correct destination with accurate context, the article is accessible, and the placement has not been altered.',
    telemetry: { speed: 'Live Check', tag: 'Verification', score: 'P0' },
  },
  {
    number: '07',
    icon: BarChart3,
    title: 'Reporting & Refinement',
    description:
      'We review campaign performance and adjust prospecting: expanding publisher categories, refining messaging, prioritizing different target pages, and reallocating effort toward stronger markets based on empirical campaign evidence.',
    telemetry: { speed: 'Monthly SLA', tag: 'Telemetry', score: 'Active' },
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            How We Approach Off-Page SEO &amp; Link Building.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Every campaign begins with the existing situation. We do not start by assigning an arbitrary backlink quantity. The strategy evolves from campaign evidence rather than a fixed monthly checklist.
          </p>
        </div>

        {/* 7-Step Process Grid (Modality B Nuxt Module Cards) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      STEP_{step.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-300 font-normal leading-relaxed">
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
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
