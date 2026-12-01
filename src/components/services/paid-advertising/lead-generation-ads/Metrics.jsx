'use client'

import React from 'react'
import { Filter, TrendingUp, Users, Award } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const metrics = [
  {
    icon: Filter,
    title: 'Cost Per Qualified Lead (CPQL)',
    role: 'The True Efficiency Benchmark',
    formula: 'Total Ad Spend ÷ Verified Qualified Inquiries',
    desc: 'Measures the cost to acquire inquiries that meet agreed qualification criteria (budget, location, authority, need), filtering out raw submission noise.',
  },
  {
    icon: TrendingUp,
    title: 'Cost Per Opportunity',
    role: 'Pipeline Conversion Velocity',
    formula: 'Total Ad Spend ÷ Pipeline Sales Opportunities',
    desc: 'Connects advertising spend directly to genuine sales conversations where your team presents a formal proposal, contract, or demo.',
  },
  {
    icon: Award,
    title: 'Customer Acquisition Cost (CAC)',
    role: 'Commercial Business Reality',
    formula: 'Total Media Spend ÷ Verified Closed-Won Customers',
    desc: 'Brings advertising investments together with actual closed business, providing an unvarnished metric of customer acquisition economics.',
  },
  {
    icon: Users,
    title: 'Lead-to-Customer Close Rate',
    role: 'Sales-Marketing Feedback Loop',
    formula: '(Closed Customers ÷ Total Leads Generated) × 100%',
    desc: 'Compares close rates across channels, ad groups, and creative hooks to isolate which campaigns attract high-margin clients versus tire-kickers.',
  },
]

export default function Metrics() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Lead Quality Measurement: From Lead to Customer.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Lead generation reporting should reflect the full sales journey. We evaluate campaigns not by initial form submissions, but by the pipeline revenue they generate.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-8">
          {metrics.map((m, idx) => {
            const Icon = m.icon
            return (
              <div
                key={m.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="mb-5 flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                  {m.role}
                </p>
                <h3 className="font-heading text-xl font-medium text-white mb-3">
                  {m.title}
                </h3>

                <p className="mb-4 border-l-2 border-purple-600/60 pl-3.5 font-mono text-xs text-zinc-200 leading-relaxed">
                  <span className="text-zinc-400">Calculation: </span>
                  {m.formula}
                </p>

                <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                  {m.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Closed-Loop Pipeline Callout */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              Closed-Loop Pipeline Tracking
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              Connect Advertising Directly to Closed Revenue
            </h3>
            <p className="text-sm text-zinc-300 font-normal leading-relaxed">
              We configure your ad tracking and CRM workflows so executive dashboards clearly illustrate which ad campaigns drove verified revenue, moving far beyond superficial form-fill counts.
            </p>
          </div>
          <PosterButton
            href="#pricing"
            variant="primary"
            className="shrink-0 whitespace-nowrap"
          >
            Review Growth Plans &rarr;
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
