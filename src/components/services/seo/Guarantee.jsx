'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { Check } from 'lucide-react'

const commitments = [
  'Sound strategy',
  'Technically correct implementation',
  'Useful content',
  'Relevant authority building',
  'Transparent reporting',
  'Continuous optimization based on available evidence',
]

export default function Guarantee() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Pure Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Why We Don&apos;t Guarantee Google Rankings.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            No SEO agency controls Google&apos;s algorithms, competitor activity, search demand, or every technical factor that can influence search results. For that reason, we do not guarantee a specific Google position such as #1.
          </p>
        </div>

        {/* 12-Column Responsive Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Narrative Column (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <p>
                Instead, we focus on the areas we can control: sound strategy, technically correct implementation, useful content, relevant authority building, transparent reporting, and continuous optimization based on available evidence.
              </p>
              <div className="h-px w-full bg-white/[0.06]" />
              <p>
                Our commitment is to explain the work clearly, prioritize meaningful opportunities, and avoid tactics that create unnecessary long-term risk.
              </p>
            </div>
          </div>

          {/* Right Commitments Card (6 cols) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
                What We Focus On
              </span>

              <ul className="mt-6 space-y-3.5 border-t border-white/[0.06] pt-5">
                {commitments.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="text-sm sm:text-base font-medium text-white">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/[0.06] pt-6">
                <PosterButton href="/contact" variant="outline" className="w-full justify-center">
                  Talk to the Framecipher SEO Team
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
