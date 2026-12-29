'use client'

import React from 'react'
import { AlertCircle, X } from 'lucide-react'

const problems = [
  'Little differentiation between competing product pages',
  'Copy that does not reflect your target customer',
  'Missed opportunities to explain product benefits',
  'Weak brand positioning',
  'Less original value on the product page',
  'A product page that feels interchangeable with competitors',
]

export default function WhyGenericFallsShort() {
  return (
    <section
      id="why-generic"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Generic Manufacturer Copy Falls Short
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p>
                Many ecommerce stores start with the product information supplied by a manufacturer. That information can be useful as a factual source. The problem begins when the same description is published unchanged across multiple retailer websites.
              </p>
              <p className="text-zinc-300">
                This does not mean Google automatically applies a &ldquo;duplicate content penalty.&rdquo; Similar or syndicated content can exist without triggering a manual penalty. The stronger concern is whether your page provides enough unique value and relevance for search engines and shoppers to choose it over competing pages.
              </p>
              <p className="text-white font-medium">
                That is why we do not simply replace words with synonyms. We research the product, understand the intended buyer, and build original messaging around the verified product information.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <AlertCircle className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">6 Common Gaps</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                The result can be:
              </h3>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6">
                {problems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-200">
                    <X className="h-4 w-4 text-rose-400 shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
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
