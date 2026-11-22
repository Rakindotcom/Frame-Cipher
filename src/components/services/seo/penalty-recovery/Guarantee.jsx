'use client'

import React from 'react'
import { Check, X } from 'lucide-react'

export default function Guarantee() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-tight">
            What We Can and Can&apos;t Guarantee.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            We promise a documented, evidence-based recovery process. We do not make false promises on outcomes that Google alone decides.
          </p>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 1: What We Deliver */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 space-y-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider">
              <Check className="h-4 w-4 text-emerald-400" strokeWidth={2.5} />
              <span>What We Deliver</span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              Documented, Evidence-Based Process
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed">
              We commit to a documented, evidence-based process within the agreed scope of your engagement.
            </p>

            <div className="rounded-xl border border-white/[0.06] bg-[#18181B] p-4 text-xs text-zinc-300 leading-relaxed">
              Depending on the selected service, that can include a root-cause investigation, written findings, prioritized remediation plan, implementation work, reconsideration documentation, and recovery monitoring.
            </div>
          </div>

          {/* Card 2: What We Cannot Guarantee */}
          <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 space-y-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider">
              <X className="h-4 w-4 text-zinc-400" strokeWidth={2.5} />
              <span>What We Cannot Guarantee</span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              No Fabricated Timelines or Ranking Promises
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed">
              We do not guarantee restored rankings, recovered traffic, successful reconsideration, a specific Google review time, or a specific recovery date.
            </p>

            <div className="rounded-xl border border-white/[0.06] bg-[#18181B] p-4 text-xs text-zinc-300 leading-relaxed space-y-2">
              <p>
                A manual-action decision remains with Google, while algorithmic recovery depends on how Google&apos;s systems reassess the site after improvements.
              </p>
              <p className="font-medium text-white">
                Our commitment is to diagnose the issue carefully, address the identified cause within the agreed scope, document the work, and report the evidence honestly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
