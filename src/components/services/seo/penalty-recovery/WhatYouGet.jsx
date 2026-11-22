'use client'

import React from 'react'
import {
  Search,
  FileText,
  Compass,
  Wrench,
  FileCheck,
  Activity,
  Download,
  Star,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const deliverables = [
  {
    title: 'Root Cause Diagnosis',
    icon: Search,
    body: 'A clear assessment of whether the decline appears related to a manual action, update impact, technical problem, security issue, or another search-performance factor.',
    speed: 'Phase 01',
    tag: 'Root Cause',
    score: 'Diagnosed',
  },
  {
    title: 'Evidence & Impact Report',
    icon: FileText,
    body: 'A documented report showing what changed, which pages or queries were affected, the evidence supporting the diagnosis, and the main issues requiring attention.',
    speed: 'Phase 02',
    tag: 'Evidence',
    score: 'Documented',
  },
  {
    title: 'Prioritized Recovery Plan',
    icon: Compass,
    body: 'A practical recovery roadmap organized by severity, impact, implementation requirements, and logical sequence.',
    speed: 'Phase 03',
    tag: 'Roadmap',
    score: 'Prioritized',
  },
  {
    title: 'Remediation & Implementation',
    icon: Wrench,
    body: 'Where included in the engagement, we implement the agreed technical, content, structural, or link-related fixes identified during the investigation.',
    speed: 'Phase 04',
    tag: 'Fixes',
    score: 'Implemented',
  },
  {
    title: 'Reconsideration Documentation',
    icon: FileCheck,
    body: 'For manual actions, we organize the remediation evidence and supporting information needed for a clear reconsideration request.',
    speed: 'Phase 05',
    tag: 'Review Ready',
    score: 'Documented',
  },
  {
    title: 'Recovery Monitoring',
    icon: Activity,
    body: 'We track the relevant visibility and technical indicators after remediation so the recovery process can be evaluated using evidence rather than assumptions.',
    speed: 'Phase 06',
    tag: 'Monitoring',
    score: 'Tracked SLA',
  },
]

export default function WhatYouGet() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Left Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32 space-y-6">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.05]">
                What You Get With Framecipher Penalty Recovery.
              </h2>
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                Our deliverables are designed to move from an unclear traffic loss to a documented diagnosis, prioritized action, and measurable recovery.
              </p>
              <div className="pt-2">
                <PosterButton href="/contact">
                  Start Your Recovery &rarr;
                </PosterButton>
              </div>
            </div>
          </div>

          {/* Scrolling Right Column (7 cols) with Modality B cards */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {deliverables.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="group relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        Deliverable 0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {item.body}
                    </p>
                  </div>

                  {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
                  <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{item.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{item.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                        <span>{item.score}</span>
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
      </div>
    </section>
  )
}
