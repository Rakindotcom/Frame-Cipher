'use client'

import React from 'react'
import { Scale, ShieldCheck, XCircle, Check } from 'lucide-react'

const variables = [
  'Product consumer demand',
  'Competitor pricing shifts',
  'Review velocity & star rating',
  'Detail page conversion quality',
  'FBA stock & inventory health',
  'Amazon fee structure changes',
  'Buy Box suppression events',
  'Seasonality & Prime Day surges',
]

const commitments = [
  'Disciplined campaign architecture and keyword isolation (no bloated auto groups)',
  'Continuous search-term harvesting moving converting queries to manual exact',
  'Relentless negative keyword pruning to eliminate non-converting budget bleed',
  'Dynamic bid and placement multiplier optimization tied to target ACOS',
  'Daily surveillance of retail readiness, pricing, and Buy Box win rates',
  '100% client account ownership with zero media spend markup',
  'Transparent executive reporting measuring blended TACOS and contribution margin',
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
            We do not make fabricated guarantees of guaranteed #1 organic rankings or specific fixed ACOS percentages. Amazon is a dynamic marketplace influenced by market demand, competitor maneuvers, inventory, and reviews outside any agency’s unilateral control.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: External Marketplace Variables */}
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
              Marketplace Variables Beyond Any Agency&apos;s Direct Control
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
