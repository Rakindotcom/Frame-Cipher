'use client'

import React from 'react'
import { ShieldCheck, Check, AlertCircle } from 'lucide-react'

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 md:p-12 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
              Transparent Strategy Guarantee.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Every strategy document goes through a comprehensive live walkthrough session, so nothing gets handed over without the opportunity to ask questions, resolve edge cases, and clarify exactly how to execute it.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 pt-6 border-t border-white/[0.06]">
            {/* What We Guarantee */}
            <div className="rounded-2xl border border-emerald-500/30 bg-[#121614] p-6 sm:p-7 space-y-3 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-emerald-500/30 before:to-transparent">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
                <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} />
                <span>What We Unconditionally Guarantee</span>
              </div>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                A custom, rigorous SEO strategy genuinely built around your actual business situation, verified team resources, technical constraints, and revenue goals—never a canned template with your business name inserted.
              </p>
            </div>

            {/* Honest Ranking Reality */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-6 sm:p-7 space-y-3 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs uppercase tracking-wider">
                <AlertCircle className="h-4 w-4 text-purple-600 shrink-0" />
                <span>Honest Ranking Outcome Policy</span>
              </div>
              <p className="text-sm font-normal leading-relaxed text-zinc-400">
                We never make fake guarantees of overnight #1 rankings from strategy alone, as execution quality, dev speed, and competitor counter-moves impact organic outcomes. We guarantee empirical direction that maximizes your probability of sustainable ranking success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
