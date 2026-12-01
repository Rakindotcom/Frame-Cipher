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
} from 'lucide-react'

const milestones = [
  {
    phase: '01',
    label: 'Initial Social Audit',
    icon: Search,
    timing: 'Within 3 Business Days',
    detail: 'The initial social audit is typically completed within a few business days.',
  },
  {
    phase: '02',
    label: 'Strategy & First Monthly Calendar',
    icon: Calendar,
    timing: '1 to 2 Weeks',
    detail: 'Your initial content strategy and first monthly calendar are usually prepared within one to two weeks after the engagement begins, depending on the scope and approval process.',
  },
  {
    phase: '03',
    label: 'Publishing & Community Management',
    icon: Send,
    timing: 'Immediately Post-Approval',
    detail: 'Once the strategy and content are approved, regular publishing and community management begin.',
  },
  {
    phase: '04',
    label: 'Meaningful Outcomes',
    icon: TrendingUp,
    timing: 'Cumulative (Months 2+)',
    detail: 'Social media growth is cumulative. Early performance signals may appear within the first few weeks, while meaningful audience and business outcomes generally require consistent management over several months.',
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
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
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
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.14em] tabular-nums text-zinc-500 whitespace-nowrap">
                        STAGE {m.phase}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                      {m.label}
                    </h3>

                    <p className="my-2.5 font-mono text-xs text-zinc-400">
                      {m.timing}
                    </p>

                    <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* SUB-SECTION 2: What You Can Expect From Our Service */}
        <div className="border-t border-white/[0.08] pt-16">
          <div className="max-w-3xl space-y-4 mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What You Can Expect From Our Service.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              You can expect a structured social media management process rather than a simple monthly content drop. That includes:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 10 Checklist Items inside a clean Modality B card (7 cols) */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {includedDeliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Commitment Card (5 cols) */}
            <div className="group lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                  <ShieldCheck className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                    Sustainable Social Management
                  </span>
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
              </div>

              <div className="pt-2">
                <PosterButton href="/contact" variant="outline" className="w-full justify-center whitespace-nowrap">
                  Get Your Free Social Audit &rarr;
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
