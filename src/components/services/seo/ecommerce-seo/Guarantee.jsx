'use client'

import React from 'react'
import { ShieldCheck, ShieldAlert, Check, X } from 'lucide-react'

const commitments = [
  'A defined SEO scope',
  'Structured research and strategy',
  'Technical recommendations',
  'Implementation within the agreed scope',
  'Product and category optimization',
  'Transparent reporting',
  'Data-based recommendations',
  'Review and approval before agreed changes go live',
]

const nonGuarantees = [
  '#1 Google rankings',
  'A specific traffic increase',
  'A fixed number of sales',
  'A fixed revenue amount',
  'A specific ranking date',
  'Permanent rankings for individual keywords',
]

export default function Guarantee() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Ethical Framework // Honest Guarantees
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What Ecommerce SEO Can and Can&apos;t Guarantee.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            SEO performance depends on many factors outside an agency&apos;s direct control. Search algorithms, competitors, market demand, product quality, pricing, seasonality, and website conversion rates can all affect results.
          </p>
        </div>

        {/* 2-Column Split: Commitments vs What Cannot Guarantee */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* What We Commit To */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-[#121614] p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-emerald-500/30 before:to-transparent">
            <div>
              <div className="flex items-center gap-3.5 pb-6 border-b border-emerald-500/20">
                <ShieldCheck className="h-8 w-8 text-emerald-400 strokeWidth={1.75} transition-transform duration-200 group-hover:scale-110" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    Transparent Standards
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-medium text-white">
                    What We Commit To
                  </h3>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {commitments.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 font-mono text-[11px] text-zinc-400 border-t border-emerald-500/20 pt-4 leading-relaxed">
              <span className="text-emerald-400 mr-1.5 font-bold">→</span>We deliver rigorous engineering and documented milestones that you approve at every step.
            </p>
          </div>

          {/* What We Cannot Guarantee */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center gap-3.5 pb-6 border-b border-white/[0.06]">
                <ShieldAlert className="h-8 w-8 text-rose-400 strokeWidth={1.75} transition-transform duration-200 group-hover:scale-110" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    Realistic Expectations
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-medium text-white">
                    What We Cannot Guarantee
                  </h3>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {nonGuarantees.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400">
                    <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 font-mono text-[11px] text-zinc-400 border-t border-white/[0.06] pt-4 leading-relaxed">
              <span className="text-rose-400 mr-1.5 font-bold">→</span>No legitimate agency can guarantee fixed organic revenue, #1 positions, or permanent keyword rankings.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
