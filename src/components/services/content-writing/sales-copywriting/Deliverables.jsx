'use client'

import React from 'react'
import { PackageCheck, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const deliverables = [
  'Audience and offer research',
  'Buyer and objection analysis',
  'Value proposition development',
  'Sales messaging direction',
  'Persuasion structure',
  'Headline and hook options',
  'Main sales copy',
  'Benefit and offer messaging',
  'Proof integration',
  'Objection-handling copy',
  'CTA strategy',
  'Format-specific adaptation',
  'One agreed revision round',
  'Final copy prepared for implementation',
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What You Receive
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              The exact deliverables depend on the project, but a typical sales-copy engagement can include the items below. For larger projects, we define the deliverables, research depth, number of pages or assets, revision scope, and timeline before writing begins.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Get a Custom Scope
            </PosterButton>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <div className="flex items-center gap-3">
              <PackageCheck className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Sales Copywriting Engagement Deliverables
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">14 Items</span>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
