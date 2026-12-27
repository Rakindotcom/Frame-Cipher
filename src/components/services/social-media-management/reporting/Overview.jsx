'use client'

import React from 'react'
import { Check, Target } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const evaluationAreas = [
  'Brand awareness',
  'Audience growth',
  'Engagement',
  'Content performance',
  'Website traffic',
  'Lead generation',
  'Ecommerce activity',
  'Campaign performance',
  'Community response',
  'Customer feedback',
]

export default function Overview() {
  return (
    <section
      id="overview"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Social Media Reporting Built Around Business Goals, Not Vanity Metrics
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p>Every platform gives you numbers.</p>
              <p>The harder part is understanding which numbers actually matter.</p>
              <p className="text-zinc-300">
                A useful social media report should connect performance data to your business goals, identify meaningful trends, explain significant changes, and give you a clear direction for the next reporting period.
              </p>
              <p className="text-zinc-300">
                The exact KPI set depends on your business, platforms, campaign objectives, tracking setup, and available data.
              </p>
              <p className="text-white font-medium">
                Context comes before conclusions.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your Reporting Needs
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Evaluation Areas Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Target className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">10 Focus Areas</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Depending on your objectives, we can evaluate areas such as:
              </h3>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-white/[0.06] pt-6">
                {evaluationAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{area}</span>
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
