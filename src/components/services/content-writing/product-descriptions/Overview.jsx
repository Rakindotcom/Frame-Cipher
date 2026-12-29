'use client'

import React from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const pillars = [
  'What the product is',
  'Who it is for',
  'What problem it solves',
  'What makes it different',
  'Which features matter most',
  'How the product is used',
  'What buyers may be unsure about',
  'Why the product is worth considering',
  'What the shopper should do next',
]

export default function Overview() {
  return (
    <section
      id="overview"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Product Descriptions Built to Help Shoppers Understand, Trust, and Buy
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A product description should answer the questions that stand between a shopper and a purchase.
              </p>
              <p>That means more than making the copy sound attractive.</p>
              <p className="text-zinc-300">
                The result is product copy that is easier to scan, easier to understand, and more useful at the point of purchase.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your Product Catalog
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <ShoppingBag className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">9 Buying Signals</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                We structure product content around:
              </h3>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6">
                {pillars.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base font-normal text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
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
