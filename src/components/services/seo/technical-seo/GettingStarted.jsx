'use client'

import React from 'react'
import {
  FileText,
  KeyRound,
  Server,
  Target,
  Send,
  FileSearch,
  CheckSquare,
  Wrench,
  Activity,
  Download,
  Star,
} from 'lucide-react'

const startRequirements = [
  {
    num: '01',
    icon: FileText,
    title: 'Website & Business Information',
    body: 'Your website, platform, target market, and what you want technical SEO to help you achieve.',
    telemetry: { speed: 'Spec', tag: 'Domain', score: 'Req' },
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'Search & Hosting Access',
    body: 'Google Search Console, analytics, hosting, and CMS access where available for accurate diagnosis.',
    telemetry: { speed: 'OAuth/GSC', tag: 'Access', score: 'Req' },
  },
  {
    num: '03',
    icon: Server,
    title: 'Site Size & Scope Details',
    body: 'Number of URLs, CMS or framework, and any recent design, migration, or development work.',
    telemetry: { speed: 'Topology', tag: 'Catalog', score: 'Req' },
  },
  {
    num: '04',
    icon: Target,
    title: 'Business Goals',
    body: 'Tell us which markets matter, whether that is Bangladesh, international markets, or both.',
    telemetry: { speed: 'Geo', tag: 'KPIs', score: 'Req' },
  },
]

const auditSteps = [
  {
    num: '01',
    icon: Send,
    title: 'Submit Your Website',
    body: 'Send us your website, target market, and a brief description of what you want technical SEO to achieve.',
    telemetry: { speed: 'Day 01', tag: 'Intake', score: '100%' },
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'Share Required Access',
    body: 'Search Console, hosting, analytics, and CMS access help us diagnose the actual technical condition of your website.',
    telemetry: { speed: 'Day 02', tag: 'Security', score: '100%' },
  },
  {
    num: '03',
    icon: FileSearch,
    title: 'Receive a Prioritized Audit',
    body: 'We identify the technical issues that matter most and explain what should be fixed first and why.',
    telemetry: { speed: 'Week 01', tag: 'Diagnostic', score: '100%' },
  },
  {
    num: '04',
    icon: CheckSquare,
    title: 'Review the Fix Plan',
    body: 'You receive prioritized recommendations and a transparent proposal for the approved implementation scope.',
    telemetry: { speed: 'Roadmap', tag: 'Scope', score: '100%' },
  },
  {
    num: '05',
    icon: Wrench,
    title: 'Implementation & Validation',
    body: 'Approved fixes are implemented and verified against the identified problems using available evidence.',
    telemetry: { speed: 'PR/Deploy', tag: 'Code', score: '100%' },
  },
  {
    num: '06',
    icon: Activity,
    title: 'Monitor & Maintain',
    body: 'We track technical health so regressions, new issues, and additional opportunities are caught early.',
    telemetry: { speed: 'SLA', tag: 'Health', score: '99.9%' },
  },
]

export default function GettingStarted() {
  return (
    <div className="relative isolate bg-[#09090B] text-white">
      {/* Onboarding Checklist */}
      <section className="relative isolate px-4 py-20 sm:px-6 md:px-8 md:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl">
          {/* Section Header: Pure Unobstructed H2 */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              What You Need to Start a Technical SEO Audit
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
              A technical audit starts with the right information and access.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {startRequirements.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        REQ_{item.num}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-base font-medium tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                      {item.body}
                    </p>
                  </div>

                  {/* Modality B Nuxt Module Telemetry Footer */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Type">
                        <Download className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Area">
                        <Star className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.tag}</span>
                      </span>
                    </div>

                    <span
                      className="flex h-5 px-1.5 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[10px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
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

      {/* Audit Workflow Steps */}
      <section className="relative isolate px-4 py-20 sm:px-6 md:px-8 md:py-28 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl">
          {/* Section Header: Pure Unobstructed H2 */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              After You Request Your Technical SEO Audit
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
              Getting started is straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auditSteps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.num}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-[border-color,background-color] duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        STEP_{step.num}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-medium tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400 font-normal leading-relaxed">
                      {step.body}
                    </p>
                  </div>

                  {/* Modality B Nuxt Module Telemetry Footer */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Timeline">
                        <Download className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{step.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Action">
                        <Star className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{step.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Readiness">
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
    </div>
  )
}
