'use client'

import React from 'react'
import { Scale, ShieldCheck, XCircle, Check } from 'lucide-react'

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Commit To.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Professional media buyers do not make fabricated revenue claims. Real performance is built on technical accuracy and disciplined keyword management.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: What We Do Not Guarantee */}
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

            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white mb-3">
              No Unverified Guarantees
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              We do not guarantee a specific CPC, CPA, conversion rate, search volume, or revenue level. Commercial performance is influenced by factors beyond media management:
            </p>

            <div className="space-y-3 border-t border-white/[0.06] pt-5">
              {[
                'Underlying search demand volume on Bing in target locations',
                'Competitor auction bidding and seasonal CPC volatility',
                'Product pricing, brand reputation, and commercial offer viability',
                'Landing-page conversion friction, load speeds, and trust factors',
                'Macroeconomic buyer budgets and corporate procurement cycles',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <XCircle className="h-4 w-4 text-rose-400/80 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: What We Firmly Commit To */}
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

            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white mb-3">
              Our Professional Guarantee
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              What Framecipher guarantees is the rigorous, professional execution of the entire Microsoft Advertising discipline:
            </p>

            <div className="space-y-3 border-t border-white/[0.06] pt-5">
              {[
                'Proper, platform-tailored campaign structures (not raw Google clones)',
                'Accurate UET tracking and conversion goal verification prior to launch',
                'Strategic deployment of LinkedIn profile targeting attributes for B2B',
                'Disciplined negative keyword management eliminating syndicated junk',
                'Completely transparent client account ownership and zero media markups',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
