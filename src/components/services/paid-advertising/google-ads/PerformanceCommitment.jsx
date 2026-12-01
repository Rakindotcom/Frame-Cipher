'use client'

import React from 'react'
import { ShieldCheck, Check, Scale } from 'lucide-react'

const commitments = [
  'Clear, organized campaign structure',
  'Proper, audited conversion tracking',
  '100% transparent client account access',
  'Regular, disciplined performance analysis',
  'Weekly search-term and negative keyword review',
  'Evidence-driven ongoing bid & asset optimization',
  'Clear, jargon-free executive reporting',
  'Strategy adjustments based on commercial data',
]

const externalFactors = [
  'Product or service pricing vs. competitor alternatives',
  'Commercial offer strength & market differentiation',
  'Landing page load speed & mobile UX friction',
  'Market search volume & seasonal demand fluctuations',
  'Competitor auction aggressiveness & bidding wars',
  'Internal sales team follow-up speed on incoming leads',
]

export default function PerformanceCommitment() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Performance Expectations &amp; Service Commitment.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Google Ads performance depends on more than account management. Your offer, pricing, landing page, competition, search demand, market, website experience, conversion rate, sales process, and available budget can all influence the outcome.
          </p>
        </div>

        {/* Modality 2 Symmetrical Two-Column Realistic Architecture Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
          {/* Left Column: Realistic Factors & Honesty Guarantee (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 space-y-6 transition-colors duration-200 hover:border-white/[0.16]">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <Scale
                  className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                  Commercial Honesty
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Why We Never Promise Fake Fixed ROAS
              </h3>

              <div className="space-y-4 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                <p>
                  For that reason, we do not promise a fixed cost per lead, revenue figure, or return on ad spend before understanding your actual business numbers and market competition.
                </p>
                <p>
                  Where Google Ads is not a sensible fit for the unit economics of your business, we would rather identify that early than encourage unnecessary ad spend.
                </p>
              </div>

              <div className="pt-5 border-t border-white/[0.08] space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block font-semibold">
                  Variables Beyond The Ad Account
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-normal text-zinc-300">
                  {externalFactors.map((factor, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-600 shrink-0" aria-hidden="true" />
                      <span className="leading-snug">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Disciplined Process Commitments (6 cols) */}
          <div className="lg:col-span-6 group rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 space-y-6 transition-colors duration-200 hover:border-white/[0.16]">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <ShieldCheck
                className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                What We Strictly Commit To
              </span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              A Disciplined Engineering Process
            </h3>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              While external market demand fluctuates, our operational management discipline remains relentless:
            </p>

            <ul className="divide-y divide-white/[0.06] pt-1">
              {commitments.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0 text-sm font-normal text-zinc-200"
                >
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="leading-snug flex-1">{item}</span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
