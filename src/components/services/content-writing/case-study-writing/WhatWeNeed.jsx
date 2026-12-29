'use client'

import React from 'react'
import { Check, ClipboardList } from 'lucide-react'

const requirements = [
  'Access to the relevant client or customer',
  'Basic project background',
  'Information about the original challenge',
  'Details about the solution or work performed',
  'Relevant performance data',
  'Internal stakeholder access where necessary',
  'Customer approval contact',
  'Any confidentiality requirements',
  'Existing project documentation where available',
]

export default function WhatWeNeed() {
  return (
    <section
      id="what-we-need"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What We Need From You
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              You do not need to write the case study yourself. We can handle the research
              and writing process, but access to the right information is essential.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              If some information cannot be publicly disclosed, we can structure the case
              study around the information you are permitted to share.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <ClipboardList
                  className="h-7 w-7 text-purple-600"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  09 Inputs
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                Typically, we need:
              </h3>

              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {requirements.map((item) => (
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
