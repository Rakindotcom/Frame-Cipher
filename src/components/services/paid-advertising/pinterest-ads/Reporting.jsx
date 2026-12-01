'use client'

import React from 'react'
import { BarChart3, Check } from 'lucide-react'

const metrics = [
  'Impressions & Pin Clicks',
  'Outbound Clicks & CTR',
  'Cost Per Click (CPC)',
  'Total Spend & Budget Pacing',
  'Organic Pin Saves & Repins',
  'Purchases & Conversion Volume',
  'Conversion Rate (CVR)',
  'Cost Per Acquisition (CPA)',
  'Return on Ad Spend (ROAS)',
  'Product Group Performance',
  'Audience & Search Query Breakdown',
  'Creative Asset Fatigue Signals',
]

export default function Reporting() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Reporting &amp; Performance Expectations.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Reporting should explain commercial performance, not simply vomit vanity metrics. We interpret the numbers within the economics of your business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Tracked KPI Matrix (7 cols, zero box-in-box) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-heading text-xl font-medium text-white">
                  Tracked Metrics &amp; Diagnostic Signals
                </h3>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                12 Signals
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {metrics.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{m}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Commercial Reality Checks (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-purple-600 shrink-0" aria-hidden="true" />
                <h4 className="font-heading text-base font-medium text-white">
                  CTR Does Not Guarantee Profit
                </h4>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                A high Click-Through Rate or save rate on an attractive Pin means little if post-click traffic bounces. We optimize for downstream checkouts and qualified actions.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-purple-600 shrink-0" aria-hidden="true" />
                <h4 className="font-heading text-base font-medium text-white">
                  Lower CPC Is Not Always Better
                </h4>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Cheap clicks from low-intent demographic clusters often dilute conversion rates. We prioritize high-intent outbound clicks that convert into revenue.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-purple-600 shrink-0" aria-hidden="true" />
                <h4 className="font-heading text-base font-medium text-white">
                  ROAS Context vs. Net Scale
                </h4>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                A 10x ROAS on a microscopic budget does not move the needle for an enterprise. We balance optimal return with achievable scale across target territories.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
