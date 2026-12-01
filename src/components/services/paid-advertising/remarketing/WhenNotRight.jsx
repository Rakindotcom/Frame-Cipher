'use client'

import React from 'react'
import { AlertTriangle, XCircle } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const warnings = [
  'Website traffic is too low (< 1,000 monthly active visitors) to accumulate minimum audience match sizes.',
  'Monthly conversion volume is insufficient to give ad platform algorithms enough optimization signals.',
  'The buying decision is an instantaneous low-ticket impulse where shoppers decide in under 60 seconds.',
  'Underlying pixel, tracking, or tag implementation is broken or missing across checkout gateways.',
  'Consent management or regional privacy restrictions severely restrict audience pool creation.',
  'The core product or offer has not yet achieved validated market acceptance or customer demand.',
  'Media budget is better invested in high-intent Google Search or top-of-funnel paid social prospecting.',
  'Severe audience overlap across campaigns is causing self-competition and inflated CPMs.',
]

export default function WhenNotRight() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 lg:p-12 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="mb-5 flex items-start gap-3.5 max-w-3xl">
            <AlertTriangle
              className="mt-1 h-7 w-7 shrink-0 text-purple-600"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.08] tracking-tight text-white">
              When Remarketing May Not Be the Right Move.
            </h2>
          </div>

          <p className="mb-8 max-w-3xl text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Remarketing is a multiplier of existing interest. It cannot generate interest out of thin air. Increasing your remarketing budget is usually premature when:
          </p>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/[0.06] pt-6 md:grid-cols-2">
            {warnings.map((w) => (
              <li key={w} className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" aria-hidden="true" />
                <span className="text-sm text-zinc-300 font-normal leading-relaxed">{w}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <p className="max-w-2xl text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              In these situations, focusing capital on high-intent search acquisition, offer validation, and conversion rate optimization (CRO) should take priority before building complex remarketing funnels.
            </p>
            <PosterButton href="/contact" variant="outline" className="shrink-0 whitespace-nowrap">
              Get an Honest Audience Audit &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
