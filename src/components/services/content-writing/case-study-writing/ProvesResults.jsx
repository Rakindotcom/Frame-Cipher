'use client'

import React from 'react'
import { Check, FileCheck2 } from 'lucide-react'

const outcomes = [
  'Demonstrate measurable customer outcomes',
  'Show how your solution works in a real situation',
  'Address common buyer objections',
  'Give sales teams credible proof to share',
  'Help prospects recognize their own challenges',
  'Strengthen proposals and presentations',
  'Create reusable content for marketing campaigns',
  'Build a library of customer stories over time',
]

export default function ProvesResults() {
  return (
    <section
      id="proves-results"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Case Studies Built to Prove Results and Support Sales
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A case study should do more than say your business delivers good work.
              </p>
              <p>
                It should show what changed, why it changed, how it happened, and what the
                result meant for the customer. That makes a case study useful at the point
                where prospects need evidence.
              </p>
              <p className="text-zinc-300">
                We build each story around the evidence available from the actual
                engagement. We do not invent results, inflate numbers, or turn ordinary
                feedback into unsupported claims.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <FileCheck2
                  className="h-7 w-7 text-purple-600"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  08 Outcomes
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                A strong case study can help your business:
              </h3>

              <ul className="mt-5 space-y-3">
                {outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
