'use client'

import React from 'react'
import {
  Search,
  FileText,
  Wrench,
  FileCheck,
  CheckSquare,
  Activity,
  Download,
  Star,
} from 'lucide-react'

const steps = [
  {
    title: 'Initial Website & Eligibility Review',
    icon: Search,
    body: 'We start by understanding your site, its publishing model, its audience, its current AdSense status, and the reason you are seeking approval.',
    closing: 'Then we review the eligibility factors and technical access needed for the application.',
    speed: 'Days 1-2',
    tag: 'Phase 01',
    score: 'Discovery',
  },
  {
    title: 'Content & Policy Assessment',
    icon: FileText,
    body: 'We examine your important pages for originality, usefulness, content depth, prohibited or restricted topics, and other policy risks.',
    closing: 'We also review the broader publishing experience rather than judging one isolated article.',
    speed: 'Days 3-5',
    tag: 'Phase 02',
    score: 'Policy Check',
  },
  {
    title: 'Technical & Structural Fixes',
    icon: Wrench,
    body: 'We address the site-level issues that can make the website difficult to navigate, review, or maintain.',
    closing:
      'This may include broken links, redirects, accessibility problems, structural issues, page errors, and unfinished sections.',
    speed: 'Week 2',
    tag: 'Phase 03',
    score: 'Structure QA',
  },
  {
    title: 'Content and Page Improvements',
    icon: FileCheck,
    body: 'Where necessary, we improve weak pages, strengthen important site sections, create or refine trust and transparency pages, and improve content organization.',
    closing:
      'The goal is not to inflate your page count. The goal is to make the existing site more useful and complete.',
    speed: 'Week 2-3',
    tag: 'Phase 04',
    score: 'Content QA',
  },
  {
    title: 'Pre-Submission Review',
    icon: CheckSquare,
    body: 'After the agreed fixes are completed, we conduct a final review against the issues identified during the initial assessment.',
    closing:
      'We only recommend submission when the agreed readiness work has been completed to a reasonable standard.',
    speed: 'Final QA',
    tag: 'Phase 05',
    score: 'Pre-Flight',
  },
  {
    title: 'Post-Decision Support',
    icon: Activity,
    body: 'Once Google makes its decision, we can help you interpret the outcome.',
    closing:
      'If the site is approved, we can support compliant setup and ad implementation. If it is not approved, we use the new information to determine what should be reviewed or corrected before the next submission.',
    speed: 'Ongoing',
    tag: 'Phase 06',
    score: 'Ad Layout',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            How We Prepare Websites for AdSense Approval.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A structured, six-step process designed to identify real problems, execute the required
            fixes, and submit a compliant application.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Phase 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                  {item.closing && (
                    <p className="mt-3 text-xs text-zinc-400 leading-relaxed border-t border-white/[0.06] pt-3">
                      {item.closing}
                    </p>
                  )}
                </div>

                {/* Modality B Roadmap SLA Telemetry Footer */}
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
    </section>
  )
}
