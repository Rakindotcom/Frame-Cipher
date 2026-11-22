'use client'

import React from 'react'
import {
  Search,
  Sliders,
  FileSearch,
  Compass,
  Wrench,
  FileCheck,
  Activity,
  Download,
  Star,
} from 'lucide-react'

const steps = [
  {
    title: 'Initial Diagnosis & Data Collection',
    icon: Search,
    body: 'We begin by collecting the available evidence from Search Console, analytics, site data, technical changes, backlink history, and your description of what happened. The first objective is to understand the timeline before recommending changes.',
    speed: 'Days 1-2',
    tag: 'Phase 01',
    score: 'Discovery',
  },
  {
    title: 'Impact & Scope Analysis',
    icon: Sliders,
    body: 'We identify the size and pattern of the visibility loss. This includes looking at affected pages, queries, traffic sources, countries, devices, content categories, and important commercial URLs.',
    speed: 'Days 3-4',
    tag: 'Phase 02',
    score: 'Impact Map',
  },
  {
    title: 'Root Cause Investigation',
    icon: FileSearch,
    body: 'We compare the evidence against likely causes, including manual actions, Google updates, technical changes, migrations, indexing issues, security problems, backlink patterns, content quality, and competitive SERP changes.',
    speed: 'Days 5-7',
    tag: 'Phase 03',
    score: 'Root Cause',
  },
  {
    title: 'Remediation Planning',
    icon: Compass,
    body: 'Once the likely cause is established, we create a prioritized recovery plan showing what needs to be fixed, what can be left unchanged, and what evidence should be documented.',
    speed: 'Week 2',
    tag: 'Phase 04',
    score: 'Roadmap',
  },
  {
    title: 'Implementation & Documentation',
    icon: Wrench,
    body: 'We implement agreed fixes and maintain a record of the work completed. For manual actions, documentation can be especially important because Google asks reconsideration requests to explain the violation, the corrective steps, and the results of those efforts.',
    speed: 'Weeks 2-4',
    tag: 'Phase 05',
    score: 'Remediation',
  },
  {
    title: 'Reconsideration or Reassessment',
    icon: FileCheck,
    body: 'Manual actions may require a reconsideration request after the underlying violation has been fixed. Algorithmic and technical recovery does not use the same process. Instead, changes need to be implemented and then assessed as Google recrawls and reassesses the site.',
    speed: 'Reassess',
    tag: 'Phase 06',
    score: 'Submission',
  },
  {
    title: 'Recovery Validation & Prevention',
    icon: Activity,
    body: 'We monitor whether the affected pages and queries are showing signs of improvement and whether the original technical, content, or policy issue has been resolved. We also identify preventive changes that can reduce the chance of the same problem recurring.',
    speed: 'Ongoing',
    tag: 'Phase 07',
    score: 'Validation',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            How We Approach Google Penalty Recovery.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Our process is deliberately evidence-first. The right diagnosis prevents wasted work and shortens the actual recovery path.
          </p>
        </div>

        {/* 7 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Phase 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg font-medium text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {step.body}
                  </p>
                </div>

                {/* Modality B Roadmap SLA Telemetry Footer (§21.8 & §22.2) */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{step.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{step.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{step.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
