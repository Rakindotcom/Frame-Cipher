'use client'

import React from 'react'
import { Check, Clock } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'ChatGPT Ads Setup',
    fee: '৳12,000',
    feeNote: 'one-time setup',
    bestFor: 'Getting an initial ChatGPT Ads campaign structured, tracked, and verified for launch',
    included: [
      'Campaign & ad-group structure',
      'Context hints definition',
      'Initial creative direction & copy',
      'Tracking & Pixel/CAPI preparation',
      'Pre-launch readiness validation',
    ],
  },
  {
    name: 'ChatGPT Ads Management',
    fee: '৳15,000',
    feeNote: 'per month',
    bestFor: 'Focused ongoing management and optimization of active campaigns',
    popular: true,
    included: [
      'Campaign monitoring & delivery checks',
      'Context-hint refinement',
      'Ongoing creative angle testing',
      'Budget & bid optimization',
      'Monthly performance reporting',
    ],
  },
  {
    name: 'ChatGPT Ads Growth',
    fee: '৳25,000',
    feeNote: 'per month',
    bestFor: 'Multi-campaign scaling with aggressive conversion optimization',
    included: [
      'Multiple concurrent campaigns',
      'Deep context & intent testing',
      'Full conversion tracking & CAPI review',
      'Iterative creative testing program',
      'Monthly strategic alignment session',
    ],
  },
  {
    name: 'International / Multi-Market',
    fee: '৳40,000+',
    feeNote: 'per month',
    bestFor: 'Businesses targeting multiple eligible international regions simultaneously',
    included: [
      'Multi-market campaign management',
      'Country-specific localization',
      'Market-level segmentation & ad groups',
      'Cross-region budget reallocation',
      'Market-level performance attribution',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.98] tracking-[-0.03em] text-white">
            ChatGPT Ads Management Pricing.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            ChatGPT Ads management pricing depends on campaign scope, market coverage, conversion requirements, creative volume, tracking complexity, and ongoing management needs. Framecipher uses fixed service pricing rather than tying the management fee directly to media spend.
          </p>
        </div>

        {/* 4-Column Pricing Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${pkg.popular
                ? 'border-purple-600 bg-[#18181B] shadow-2xl shadow-purple-950/20'
                : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#151518]'
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Package 0{idx + 1}
                  </span>
                  {pkg.popular && (
                    <span className="bg-purple-600 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-semibold tracking-tight text-white mt-3">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                    {pkg.fee}
                  </span>
                </div>
                <span className="block font-mono text-[11px] text-zinc-400 mt-1">
                  {pkg.feeNote}
                </span>

                <div className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                  <div className="flex items-center gap-1.5 text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
                    <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                    <span>Scope &amp; Coverage</span>
                  </div>
                  <p className="font-mono text-xs font-semibold text-zinc-200">
                    Fixed Fee (Media Spend Direct)
                  </p>
                </div>

                <div className="mt-3 rounded-xl bg-[#09090B] p-3 border border-white/[0.04]">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-purple-400 font-semibold">
                    Best For
                  </span>
                  <p className="text-xs font-normal text-zinc-300 mt-1 leading-snug">
                    {pkg.bestFor}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block mb-3 font-semibold">
                    What&apos;s Included:
                  </span>
                  <ul className="space-y-2.5 text-xs text-zinc-300">
                    {pkg.included.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06]">
                <PosterButton
                  href="/contact"
                  variant={pkg.popular ? 'primary' : 'outline'}
                  className="w-full justify-center text-xs"
                >
                  Request This Plan &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
