'use client'

import React from 'react'
import {
  SearchCode,
  ListFilter,
  Code2,
  CheckCircle2,
  Activity,
  ShieldCheck,
  Download,
  Star,
} from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: SearchCode,
    title: 'Technical Audit',
    para1:
      'We examine the website’s technical infrastructure, crawlability, indexation, performance, architecture, and other relevant areas to identify issues affecting organic visibility.',
    telemetry: { speed: 'Week 01', tag: 'Discovery', score: '100%' },
  },
  {
    num: '02',
    icon: ListFilter,
    title: 'Prioritization',
    para1:
      'Not every technical issue deserves the same level of attention. We prioritize recommendations based on potential impact, urgency, business importance, implementation requirements, and available resources.',
    telemetry: { speed: 'Impact Matrix', tag: 'Backlog', score: '100%' },
  },
  {
    num: '03',
    icon: Code2,
    title: 'Implementation',
    para1:
      'Approved technical changes are implemented directly by our team or coordinated with your existing developers, depending on the project.',
    para2:
      'Changes can include technical configuration, redirects, structured data, internal linking, performance improvements, indexing controls, and other approved fixes.',
    telemetry: { speed: 'Git PR / Direct', tag: 'Code', score: '100%' },
  },
  {
    num: '04',
    icon: CheckCircle2,
    title: 'Validation',
    para1:
      'We verify whether the implemented changes actually resolved the identified problem.',
    para2:
      'Depending on the issue, validation may involve technical testing, crawling, Search Console checks, structured-data validation, performance testing, or other available evidence.',
    telemetry: { speed: 'Staging Verify', tag: 'Testing', score: '100%' },
  },
  {
    num: '05',
    icon: Activity,
    title: 'Monitoring',
    para1:
      'After implementation, we monitor the relevant technical signals to identify regressions, new issues, or additional opportunities.',
    telemetry: { speed: 'Telemetry', tag: 'Alerts', score: '99.9%' },
  },
]

export default function Process() {
  return (
    <section className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            How We Approach Technical SEO
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            We focus on fixing the right problems in the right order rather than trying to change everything at once.
          </p>
        </div>

        {/* 6 Steps Grid (Modality B Nuxt Module Cards with Telemetry Footers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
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
                      PHASE_{step.num}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm text-zinc-300 font-normal leading-relaxed">
                    <p>{step.para1}</p>
                    {step.para2 && (
                      <p className="border-l-2 border-white/[0.1] pl-3 text-zinc-400">
                        {step.para2}
                      </p>
                    )}
                  </div>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Horizon">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{step.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Stage">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{step.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Confidence">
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

          {/* 6th Transparency Block with Telemetry Footer */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-purple-600/30 bg-[#121214] p-6 sm:p-7 transition-[border-color,background-color] duration-200 hover:border-purple-600/50 hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-4">
                <ShieldCheck
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  PROTOCOL
                </span>
              </div>
              <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                Pre-Deployment Verification
              </h3>
              <p className="mt-3 text-sm text-zinc-300 font-normal leading-relaxed">
                Every approved technical change is reviewed before it touches the live site, so nothing happens without your visibility into what is changing and why.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-purple-400 pt-4 border-t border-white/[0.08]">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Full Staging Checks Included</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
