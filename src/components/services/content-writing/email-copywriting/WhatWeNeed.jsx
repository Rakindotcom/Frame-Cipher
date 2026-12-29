'use client'

import { Check, ClipboardList } from 'lucide-react'

const requirements = [
  'Business and offer information',
  'Target audience details',
  'Customer research',
  'Existing email examples',
  'Brand guidelines',
  'Preferred tone of voice',
  'Product or service information',
  'Pricing and offer details',
  'Testimonials or case studies',
  'Verified results or supporting data',
  'Previous campaign performance',
  'Email platform information',
  'Existing automation or sequence maps',
]

export default function WhatWeNeed() {
  return (
    <section
      id="what-we-need"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
              What We Need From You
            </h2>
            <p className="mt-6 text-base leading-relaxed text-zinc-400">
              Useful source information helps us make the copy more specific.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              You do not need to have everything prepared before contacting us. We can
              identify the missing information during the initial project discussion.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <ClipboardList className="h-7 w-7 text-purple-600 shrink-0" />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    SOURCE INPUTS
                  </span>
                </div>

                <p className="text-xs font-medium text-zinc-300 mb-4">
                  Depending on the project, we may need:
                </p>

                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {requirements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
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
