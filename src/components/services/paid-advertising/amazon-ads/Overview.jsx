'use client'

import React from 'react'
import { ShoppingBag, Target, Layers, BarChart3, Check } from 'lucide-react'

const pillars = [
  {
    icon: ShoppingBag,
    title: 'Product & Listing Readiness',
    desc: 'Evaluating detail pages, high-resolution imagery, A+ content, bullet clarity, and Featured Offer eligibility before committing ad budgets.',
  },
  {
    icon: Target,
    title: 'High-Intent Search & ASIN Targeting',
    desc: 'Harvesting precise commercial keywords, competitor product ASIN targets, and category placements where shoppers are primed to buy.',
  },
  {
    icon: BarChart3,
    title: 'Margin-Aware Profitability',
    desc: 'Optimizing around Break-Even ACOS, TACOS, inventory velocity, and contribution margin rather than vanity click volume.',
  },
  {
    icon: Layers,
    title: 'Cross-Channel Attribution',
    desc: 'Measuring and attributing external traffic from Google Ads, Meta Ads, and social channels directly into Amazon marketplace sales.',
  },
]

const factors = [
  'Advertising',
  'Product listings',
  'Search intent',
  'Pricing',
  'Reviews',
  'Featured Offer eligibility',
  'Inventory',
  'Conversion rate',
  'Product margins',
  'Total sales',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Strategic Thesis & Context (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Amazon Ads Built Around Products, Profitability &amp; Marketplace Performance.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                Amazon advertising is not simply about generating clicks. A campaign can attract relevant shoppers and still struggle when the product page is weak, the price is uncompetitive, inventory is limited, or the product does not convert against competing offers.
              </p>
              <p className="text-sm sm:text-base text-zinc-400">
                Amazon itself highlights factors such as product detail page quality, inventory, pricing, and Featured Offer eligibility when preparing products for advertising. We use those signals to make better advertising decisions instead of managing ACOS in isolation.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 mb-4">
                Key Marketplace Interdependencies
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {factors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: 4 Architecture Alignment Vectors (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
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
                  <h3 className="font-heading text-base sm:text-lg font-medium text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
