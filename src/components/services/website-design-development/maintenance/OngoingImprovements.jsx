'use client'

import React from 'react'
import { Check } from 'lucide-react'

const ongoingImprovements = [
  'Performance optimization',
  'UX improvements',
  'Conversion-focused changes',
  'New landing pages',
  'Small functionality enhancements',
  'Integration improvements',
  'Technical SEO fixes',
  'Ecommerce improvements',
  'Security hardening',
  'New features through separate development scope',
  'Mobile responsive polish and touch-target refinement',
  'Automated testing and continuous delivery pipelines',
]

export default function OngoingImprovements() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Continuous Evolution
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Post-Launch Support &amp; Ongoing Improvements.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Website maintenance can identify opportunities that go beyond routine upkeep. As the website develops, we can support improvements such as:
          </p>
        </div>

        {/* Ongoing Improvements Card - Modality B */}
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ongoingImprovements.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-xs sm:text-sm font-normal text-zinc-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
