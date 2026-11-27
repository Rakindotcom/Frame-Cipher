'use client'

import React from 'react'
import {
  Check,
  Search,
  ShieldCheck,
  Clock,
  KeyRound,
  Target,
  Layers,
  BarChart2,
  Send,
  FileText,
  Sliders,
  TrendingUp,
  Download,
  Star,
  Activity,
} from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const auditInputs = [
  {
    tag: 'INPUT 01',
    title: 'Ad Account & Platform Access',
    body: 'Relevant access to the advertising platforms, analytics, and CRM you currently use, where available.',
    icon: KeyRound,
  },
  {
    tag: 'INPUT 02',
    title: 'Business & Offer Details',
    body: 'Your core products or services, target customers, target markets, and the commercial objectives paid media needs to support.',
    icon: Target,
  },
  {
    tag: 'INPUT 03',
    title: 'Current Tracking & Assets',
    body: 'Existing conversion setup, creatives, landing pages, and any previous reports or campaign notes.',
    icon: Layers,
  },
  {
    tag: 'INPUT 04',
    title: 'Commercial Goals',
    body: 'What paid advertising should produce, whether that means leads, sales, bookings, sign-ups, revenue, or customer acquisition.',
    icon: BarChart2,
  },
]

const auditFindings = [
  'Where your budget is going.',
  'What your campaigns are actually producing.',
  'What should be fixed first.',
  'Which opportunities deserve further investment.',
]

const auditSteps = [
  {
    step: '01',
    title: 'Submit Your Account & Goals',
    body: 'Send us the relevant access and a brief description of what paid advertising should produce for your business.',
    icon: Send,
    telemetry: { speed: 'Day 1 Intake', tag: 'Credentials', score: 'P0 Intake' },
  },
  {
    step: '02',
    title: 'Receive the Account Review',
    body: 'We review campaign structure, conversion setup, targeting, creative, landing-page journey, and budget allocation.',
    icon: Search,
    telemetry: { speed: 'Days 2–3', tag: 'Diagnostic', score: 'Deep Audit' },
  },
  {
    step: '03',
    title: 'Get Your Findings',
    body: 'You will see where budget is going, what campaigns are producing, what should be fixed first, and which opportunities deserve investment.',
    icon: FileText,
    telemetry: { speed: 'Day 4 Brief', tag: 'Roadmap', score: 'Executive' },
  },
  {
    step: '04',
    title: 'Review the Proposal',
    body: 'You receive a custom quotation and can review the recommended scope and budget before making a commitment.',
    icon: Sliders,
    telemetry: { speed: 'Day 5 Scope', tag: 'Commercials', score: 'Fixed SLA' },
  },
  {
    step: '05',
    title: 'Approve the Plan',
    body: 'No campaigns or budget changes begin without your approval.',
    icon: ShieldCheck,
    telemetry: { speed: 'Client Gate', tag: 'Sign-off', score: '100% Owned' },
  },
  {
    step: '06',
    title: 'Execution Begins',
    body: 'Our in-house team manages, tests, and optimizes the agreed campaign plan.',
    icon: TrendingUp,
    telemetry: { speed: 'Sprint 01', tag: 'Live Media', score: 'In-House' },
  },
]

export default function GettingStarted() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Start With a Free Ad Account Audit.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Your current ad account may be generating useful business results, wasting budget, or doing a little of both. The first step is to find out which is actually happening. Framecipher can review your current campaigns, conversion setup, targeting, creative, landing-page journey, and budget allocation, then identify the main opportunities and problems.
          </p>
        </div>

        {/* 2-Column Findings & Requirements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Column: What You Will See (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 space-y-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                AUDIT DELIVERABLE
              </span>
              <Search className="h-5 w-5 text-purple-600" />
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
              You will clearly see:
            </h3>

            <ul className="space-y-3.5">
              {auditFindings.map((finding) => (
                <li key={finding} className="flex items-start gap-3 text-sm sm:text-base text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-1" strokeWidth={2.5} />
                  <span className="leading-relaxed">{finding}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <PosterButton href="/contact" variant="primary">
                Get Your Free Ad Account Audit &rarr;
              </PosterButton>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                <span>Delivered in 3 Business Days</span>
              </div>
            </div>
          </div>

          {/* Right Column: What We Need From You (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                What We Need
              </h3>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                4 Requirements
              </span>
            </div>

            <div className="space-y-3.5">
              {auditInputs.map((input) => {
                const Icon = input.icon
                return (
                  <div
                    key={input.title}
                    className="rounded-xl border border-white/[0.04] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.1] hover:bg-white/[0.04] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-5 w-5 text-purple-600 shrink-0" strokeWidth={1.75} />
                        <h4 className="font-heading text-sm sm:text-base font-medium text-white">
                          {input.title}
                        </h4>
                      </div>
                      <span className="font-mono text-[10px] uppercase text-zinc-500">
                        {input.tag}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed pl-7">
                      {input.body}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Intake Security & SLA Telemetry Footer */}
            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
              <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <ShieldCheck className="h-3 w-3 text-purple-600 shrink-0" />
                  <span>NDA Safe</span>
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <Clock className="h-3 w-3 text-zinc-400 shrink-0" />
                  <span>24h Triage</span>
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                  <span>Read-Only</span>
                </span>
              </div>
              <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0">
                &gt;_
              </span>
            </div>
          </div>
        </div>

        {/* 6-Step Audit to Execution Path */}
        <div className="space-y-8">
          <div className="border-b border-white/[0.08] pb-4">
            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
              6-Step Audit to Execution Path
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auditSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
                >
                  <div>
                    {/* Top row: Bare Lucide Icon + Monospace Index */}
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <h4 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                      {step.title}
                    </h4>

                    <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                      {step.body}
                    </p>
                  </div>

                  {/* Modality B Telemetry Footer (§20 Anti-Breakdown) */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{step.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{step.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                        <span>{step.telemetry.score}</span>
                      </span>
                    </div>
                    <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                      &gt;_
                    </span>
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
