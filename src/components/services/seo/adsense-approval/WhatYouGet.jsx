'use client'

import React from 'react'
import {
  Search,
  FileText,
  Wrench,
  ShieldCheck,
  CheckCircle,
  Compass,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const deliverables = [
  {
    title: 'AdSense Readiness Assessment',
    icon: Search,
    body: 'A structured review of your current website against relevant AdSense eligibility, content, policy, navigation, technical, and traffic considerations.',
    speed: 'Phase 01',
    tag: 'Readiness',
    score: 'Documented',
  },
  {
    title: 'Written Findings & Priority Fixes',
    icon: FileText,
    body: 'You receive clear findings that explain: What is wrong → Why it matters → What needs to change → What should be fixed first. This makes the review actionable instead of leaving you with a long list of disconnected issues.',
    speed: 'Phase 02',
    tag: 'Action Plan',
    score: 'Prioritized',
  },
  {
    title: 'Content and Site Corrections',
    icon: Wrench,
    body: 'Where included in your project scope, we fix or improve the content, pages, navigation, structure, and technical elements identified during the assessment.',
    speed: 'Phase 03',
    tag: 'Fixes',
    score: 'Verified',
  },
  {
    title: 'Policy-Readiness Review',
    icon: ShieldCheck,
    body: 'We review the site again after remediation to confirm that the identified policy and readiness issues have been addressed as thoroughly as possible.',
    speed: 'Phase 04',
    tag: 'Policy QA',
    score: '100% Clean',
  },
  {
    title: 'Pre-Application Check',
    icon: CheckCircle,
    body: 'Before you submit, we perform a final readiness review to make sure the major issues identified during the engagement have been resolved.',
    speed: 'Phase 05',
    tag: 'Pre-Flight',
    score: 'Ready GSC',
  },
  {
    title: 'Re-Application Guidance',
    icon: Compass,
    body: 'For previously rejected sites, we provide targeted guidance on what to change before submitting again, rather than simply resending the same application.',
    speed: 'Phase 06',
    tag: 'Re-entry',
    score: 'Targeted Fix',
  },
]

export default function WhatYouGet() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            What You Get With Framecipher AdSense Approval.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Clear findings, specific fixes, and honest guidance designed to give your application
            the best possible chance of success.
          </p>
        </div>

        {/* 6 Deliverables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliverables.map((item, index) => {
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
                      Deliverable 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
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
    </section>
  )
}
