'use client'

import React from 'react'
import { ShoppingCart, Award, Globe2, Store, TrendingUp, Check } from 'lucide-react'

const segments = [
  {
    icon: ShoppingCart,
    title: 'Amazon-First Brands',
    desc: 'Brands whose primary commercial revenue flows through Amazon. Structured PPC management maximizes top-of-search share, protects branded search terms, and defends product detail pages against competitor poaching.',
  },
  {
    icon: Award,
    title: 'Private Label & Trademarked Brands',
    desc: 'Private-label businesses enrolled in Amazon Brand Registry seeking to unlock Sponsored Brands video, custom storefronts, A+ content, and advanced brand analytics to build enduring equity.',
  },
  {
    icon: Store,
    title: 'Ecommerce Brands Expanding to Amazon',
    desc: 'Direct-to-consumer (DTC) brands expanding into Amazon marketplaces to capture massive built-in search intent while keeping off-Amazon acquisition and Amazon Attribution aligned.',
  },
  {
    icon: Globe2,
    title: 'Multi-Marketplace Global Sellers',
    desc: 'Enterprises selling across US, UK, Canada, Australia, and UAE who require localized keyword research, market-specific budget pacing, and dedicated regional campaign architectures.',
  },
  {
    icon: TrendingUp,
    title: 'Mature Accounts Seeking Efficiency',
    desc: 'Established accounts spending $5,000 to $50,000+/mo that have plateaued. We eliminate wasted spend, restructure bloated campaigns, harvest high-performing search terms, and lower blended TACOS.',
    highlights: [
      'Scaling proven hero products profitably',
      'Harvesting search terms into single-keyword ad groups',
      'Negative keyword sculpting to cut ad waste',
      'Conquesting high-volume competitor ASINs',
      'Aligning ad bids with inventory availability',
    ],
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who Is Amazon Ads Management For?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Our Amazon PPC management services are engineered for sellers and brand owners who prioritize unit-level profitability, transparent reporting, and strategic marketplace growth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {segments.map((seg, idx) => {
            const Icon = seg.icon
            return (
              <div
                key={seg.title}
                className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  seg.highlights ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-medium text-white mb-2.5">
                    {seg.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                    {seg.desc}
                  </p>
                </div>

                {seg.highlights && (
                  <div className="mt-6 pt-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {seg.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-relaxed">{h}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
