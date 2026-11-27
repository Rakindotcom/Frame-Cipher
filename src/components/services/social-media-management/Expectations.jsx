'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import {
  Search,
  Calendar,
  Send,
  TrendingUp,
  Check,
  ShieldCheck,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const milestones = [
  {
    phase: '01',
    label: 'Initial Social Audit',
    icon: Search,
    timing: 'Within 3 Business Days',
    detail: 'The initial social audit is typically completed within a few business days.',
    telemetry: { speed: '3-Day Turnaround', tag: 'Discovery', score: 'P0 Audit' },
  },
  {
    phase: '02',
    label: 'Strategy & First Monthly Calendar',
    icon: Calendar,
    timing: '1 to 2 Weeks',
    detail: 'Your initial content strategy and first monthly calendar are usually prepared within one to two weeks after the engagement begins, depending on the scope and approval process.',
    telemetry: { speed: 'Weeks 1–2', tag: 'Strategy Plan', score: 'Pre-Approved' },
  },
  {
    phase: '03',
    label: 'Publishing & Community Management',
    icon: Send,
    timing: 'Immediately Post-Approval',
    detail: 'Once the strategy and content are approved, regular publishing and community management begin.',
    telemetry: { speed: 'Live Ops', tag: 'Execution', score: 'Zero Lag' },
  },
  {
    phase: '04',
    label: 'Meaningful Outcomes',
    icon: TrendingUp,
    timing: 'Cumulative (Months 2+)',
    detail: 'Social media growth is cumulative. Early performance signals may appear within the first few weeks, while meaningful audience and business outcomes generally require consistent management over several months.',
    telemetry: { speed: 'Month 2+', tag: 'Compounding', score: 'High Retention' },
  },
]

const includedDeliverables = [
  'A clear social media strategy',
  'Platform-specific content planning',
  'A documented content calendar',
  'Original social content based on your plan',
  'Publishing and scheduling',
  'Community and inbox management',
  'Profile optimization',
  'Performance reporting',
  'Ongoing strategy adjustments',
  'Client review and approval before publishing',
]

export default function Expectations() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* SUB-SECTION 1: Timeline & What to Expect */}
        <div>
          <div className="max-w-3xl space-y-4 mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
              Timeline &amp; What to Expect.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              The initial social audit is typically completed within a few business days. Your initial content strategy and first monthly calendar are usually prepared within one to two weeks after the engagement begins. Once approved, regular publishing and community management begin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.phase}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-2">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                      />
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        Stage {m.phase}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                      {m.label}
                    </h3>

                    <div className="my-2.5 inline-block font-mono text-[11px] text-purple-400 font-semibold">
                      {m.timing}
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                      {m.detail}
                    </p>
                  </div>

                  {/* Modality B Telemetry Footer (§20 Anti-Breakdown) */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{m.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                        <span>{m.telemetry.score}</span>
                      </span>
                    </div>
                    <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0">
                      &gt;_
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* SUB-SECTION 2: What You Can Expect From Our Service */}
        <div className="border-t border-white/[0.08] pt-16">
          <div className="max-w-3xl space-y-4 mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
              What You Can Expect From Our Service.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              You can expect a structured social media management process rather than a simple monthly content drop. That includes:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 10 Checklist Items (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {includedDeliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.04] bg-[#121214] p-4 transition-colors hover:border-white/[0.1]"
                >
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-xs sm:text-sm font-medium text-white leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Commitment Card (5 cols) */}
            <div className="lg:col-span-5 relative rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                  Sustainable Social Management
                </span>
                <ShieldCheck className="h-5 w-5 text-purple-600" />
              </div>

              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Sustainable Management, Not Vanity Metrics
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                Our goal is to keep your social presence active, useful, consistent, and aligned with your business.
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                We focus on sustainable management rather than chasing vanity metrics or promising viral results.
              </p>

              <div className="pt-2">
                <PosterButton href="/contact" variant="outline" className="w-full justify-center">
                  Get Your Free Social Audit
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
