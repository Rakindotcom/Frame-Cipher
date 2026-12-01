'use client'

import React from 'react'
import { Check, BarChart3 } from 'lucide-react'

const reportMetrics = [
  'Impressions',
  'Clicks',
  'CTR (Click-Through Rate)',
  'CPC (Cost Per Click)',
  'CPM (Cost Per Mille)',
  'Total Advertising Spend',
  'Total Conversions',
  'Conversion Rate (%)',
  'Cost Per Conversion (CPA)',
  'Campaign-Level Performance Trends',
  'Ad-Group Performance Segmentation',
  'Creative Asset Performance',
  'Key Commercial Observations',
  'Actionable Optimization Actions',
]

export default function Reporting() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Reporting &amp; Performance Expectations.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Good reporting should make campaign performance easier to understand.
          </p>
        </div>

        {/* 2-Column Split: Metrics Card vs Interpretation */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Metrics Card (6 cols, zero box-in-box) */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <BarChart3 className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                14 Metrics
              </span>
            </div>
            <p className="text-base font-normal text-zinc-300">
              Depending on the campaign setup, your reports can include:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {reportMetrics.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Narrative Analysis Cards (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-3">
              <h3 className="font-heading text-xl font-medium text-white">
                Platform Reporting Capabilities
              </h3>
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                OpenAI Ads Manager currently provides campaign performance data including impressions, clicks, and spend, with additional reporting available for CTR, CPC, CPM, and conversions depending on the campaign and measurement setup.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-3">
              <h3 className="font-heading text-xl font-medium text-white">
                Business-Led Interpretation
              </h3>
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also explain performance in business terms. A lower CPC does not automatically mean a campaign improved if lead quality declined. Likewise, higher traffic does not automatically mean stronger performance if the landing page fails to convert.
              </p>
              <p className="border-l-2 border-purple-600/60 pl-4 text-sm font-normal leading-relaxed text-zinc-200">
                Our reporting focuses on the relationship between media delivery, user intent, conversions, and business outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
