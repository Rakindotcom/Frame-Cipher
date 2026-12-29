'use client'

import React from 'react'
import { ClipboardList, Check } from 'lucide-react'

const materials = [
  'Product specifications',
  'Manufacturer documentation',
  'Product images',
  'Existing product pages',
  'Product samples where available',
  'Brand guidelines',
  'Target customer information',
  'Customer reviews',
  'Competitor product URLs',
  'Certifications',
  'Warranty information',
  'Usage or care instructions',
]

export default function WhatWeNeed() {
  return (
    <section
      id="what-we-need"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What We Need From You
            </h2>
            <div className="space-y-3 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p>The more accurate the product information, the more accurate the final copy.</p>
              <p className="text-zinc-300">
                You do not need to provide every item listed. If important product information is missing, we will flag it before making claims that cannot be supported.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <ClipboardList className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">Source Materials</span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Useful source materials include:
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
                {materials.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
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
