'use client'

import React from 'react'
import { Check, Compass } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const pillars = [
  'Existing content library & performance baseline',
  'Business goals & commercial priorities',
  'Target audience, buyer journey & objections',
  'Search demand & competitive content gaps',
  'Realistic team resources & execution capacity',
]

export default function StrategyFirst() {
  return (
    <section
      id="strategy-first"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Content Strategy Built Around Business Goals, Audience Intent &amp; Growth
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A content calendar can tell you what to publish next month. A real content
                strategy explains why those topics matter, who they serve, how they
                connect, and what they are expected to accomplish.
              </p>
              <p>
                We start with what already exists. Then we study your business goals,
                audience, search demand, competitors, buyer journey, and available
                resources.
              </p>
              <p className="text-zinc-300">
                The result is a practical content system your team can actually execute.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Request a Content Strategy
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Compass
                  className="h-7 w-7 text-purple-600"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  Foundation
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                What shapes your content system:
              </h3>

              <ul className="mt-5 space-y-3">
                {pillars.map((item) => (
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
