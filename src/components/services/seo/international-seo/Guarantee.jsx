'use client'

import React from 'react'
import { ShieldCheck, ShieldAlert, Check, X } from 'lucide-react'

const commitments = [
  'Defined project deliverables',
  'International market research',
  'Documented SEO strategy',
  'Technical implementation within scope',
  'Hreflang validation & mapping',
  'Market-specific keyword research',
  'Localization recommendations',
  'Reporting and empirical analysis',
  'Ongoing optimization recommendations',
]

const nonGuarantees = [
  'A #1 ranking in any country',
  'A specific ranking position',
  'A fixed traffic increase',
  'A fixed number of leads',
  'Guaranteed revenue',
  'A specific market-entry ranking date',
  'Permanent rankings',
]

export default function Guarantee() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Transparent Commitments // Ethical SLA
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What International SEO Can and Can&apos;t Guarantee.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            International SEO depends on competition, content quality, authority, search demand, technical implementation, user behavior, and search-engine systems outside any agency&apos;s direct control.
          </p>
        </div>

        {/* 2 Column Comparison: Commitments vs What We Cannot Guarantee */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Commitments Card */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-[#121614] p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-emerald-500/30 before:to-transparent">
            <div>
              <div className="flex items-center gap-3.5 pb-6 border-b border-emerald-500/20">
                <ShieldCheck className="h-8 w-8 text-emerald-400 strokeWidth={1.75} transition-transform duration-200 group-hover:scale-110" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    Empirical Engineering
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-white">
                    What We Commit To
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm text-zinc-300">
                Depending on the agreed scope, Framecipher can commit to:
              </p>

              <ul className="mt-6 space-y-3.5">
                {commitments.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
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

          {/* Non-Guarantees Card */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div>
              <div className="flex items-center gap-3.5 pb-6 border-b border-white/[0.06]">
                <ShieldAlert className="h-8 w-8 text-rose-400 strokeWidth={1.75} transition-transform duration-200 group-hover:scale-110" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    Ethical Policy
                  </span>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-white">
                    What We Cannot Guarantee
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm text-zinc-400">
                We do not guarantee:
              </p>

              <ul className="mt-6 space-y-3.5">
                {nonGuarantees.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400">
                    <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 font-mono text-[11px] text-zinc-400 border-t border-white/[0.06] pt-4 leading-relaxed">
              <span className="text-rose-400 mr-1.5 font-bold">→</span>Our focus is to build a technically sound, market-specific SEO foundation and improve it through ongoing analysis, implementation, and performance data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
