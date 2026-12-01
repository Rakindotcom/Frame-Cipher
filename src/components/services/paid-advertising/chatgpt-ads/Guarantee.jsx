'use client'

import React from 'react'
import { Check, Scale, ShieldCheck } from 'lucide-react'

const factors = [
  'Offer quality',
  'Market demand',
  'Competition',
  'Budget',
  'Landing-page experience',
  'Conversion tracking',
  'Creative',
  'Campaign structure',
  'Platform delivery',
  'Customer behavior',
]

const commitments = [
  'Structured campaign management',
  'Accurate conversion measurement',
  'Controlled A/B testing',
  'Transparent data reporting',
  'Clear communication on what evidence shows',
]

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Do Not Guarantee.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            No responsible advertising agency can guarantee a fixed CPC, conversion rate, ROAS, or revenue outcome before campaign data exists.
          </p>
        </div>

        {/* 2-Column Split: Influencing Factors vs Our Disciplined Commitment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Reality of Influencing Factors */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-9 space-y-6 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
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

            <h3 className="font-heading text-2xl font-medium text-white">
              Performance Depends on Factors Including:
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-zinc-300">
              {factors.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-600 shrink-0" aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Our Strict Agency Commitment */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-9 space-y-6 transition-colors duration-200 hover:border-white/[0.16] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <ShieldCheck
                className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                What We Commit To
              </span>
            </div>

            <h3 className="font-heading text-2xl font-medium text-white">
              What We Actually Commit To:
            </h3>

            <ul className="divide-y divide-white/[0.06]">
              {commitments.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3.5 py-2.5 first:pt-0 last:pb-0 text-sm text-zinc-200">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug flex-1">{item}</span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-l-2 border-purple-600/60 pl-4">
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Our commitment is to structured campaign management, accurate measurement, controlled testing, transparent reporting, and clear communication about what the available data shows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
