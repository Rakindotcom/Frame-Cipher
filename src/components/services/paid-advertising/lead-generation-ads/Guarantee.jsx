'use client'

import React from 'react'
import { Scale, ShieldCheck, XCircle, Check } from 'lucide-react'

const variables = [
  'Underlying offer & pricing competitiveness',
  'Commercial market demand & urgency',
  'Competitor advertising & aggressive bids',
  'Sales team follow-up speed & contact rate',
  'Internal sales closing acumen & proposal quality',
  'Length and complexity of client buying cycle',
  'Ad platform algorithm volatility',
  'Economic conditions in target territory',
]

const commitments = [
  'Rigorous multi-channel campaign strategy tailored to buyer intent',
  'Rock-solid tracking with browser pixel + server-side CAPI resilience',
  'Friction-calibrated qualification questions filtering casual tire-kickers',
  'Sub-minute automated CRM lead routing with instant rep notifications',
  'Continuous quality-weighted optimization guided by sales feedback',
  'Closed-loop reporting measuring Cost Per Qualified Lead (CPQL) and CAC',
  '100% client administrative ownership of all ad accounts, tags, and CRM assets',
  'Direct communication and rapid strategic adjustments from our Dhaka team',
]

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Commit To.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            We do not make fictitious promises of guaranteed fixed CPLs or specific numbers of closed customers. Commercial sales outcomes depend on variables such as offer competitiveness, pricing, market demand, and your sales team&apos;s follow-up speed outside any agency&apos;s control.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: Market & Operational Variables */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="mb-5 flex items-center justify-between">
              <Scale
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                01
              </span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white mb-5">
              Market &amp; Operational Variables Beyond Any Agency&apos;s Control
            </h3>

            <ul className="space-y-3 border-t border-white/[0.06] pt-5">
              {variables.map((v) => (
                <li key={v} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <XCircle className="h-4 w-4 text-rose-400/80 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Non-Negotiable Management Commitments */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="mb-5 flex items-center justify-between">
              <ShieldCheck
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                02
              </span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white mb-5">
              Our Non-Negotiable Management Commitments
            </h3>

            <ul className="space-y-3 border-t border-white/[0.06] pt-5">
              {commitments.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-relaxed">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
