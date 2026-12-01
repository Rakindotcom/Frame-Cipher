'use client'

import React from 'react'
import { Box, Sparkles, Video, Monitor, Radio, Store } from 'lucide-react'

const solutions = [
  {
    icon: Box,
    badge: 'Core Performance',
    title: 'Sponsored Products',
    desc: 'Cost-per-click ads for individual items appearing directly in search results and product detail pages. They form the primary engine of purchase-ready Amazon traffic and keyword-to-sale attribution.',
  },
  {
    icon: Sparkles,
    badge: 'Brand Registry Required',
    title: 'Sponsored Brands',
    desc: 'Top-of-search headline banner ads featuring your brand logo, custom headline, and multiple curated products. Guides shoppers to your custom product collections or official Amazon Brand Store.',
  },
  {
    icon: Video,
    badge: 'High Conversion Hook',
    title: 'Sponsored Brands Video',
    desc: 'Auto-playing in-feed video ads demonstrating product benefits and unboxing utility right in search results. Proven to capture attention and achieve higher CTR than static product placements.',
  },
  {
    icon: Monitor,
    badge: 'Audience & Retargeting',
    title: 'Amazon Display Ads',
    desc: 'Self-service display placements (previously Sponsored Display) reaching high-intent shoppers across Amazon detail pages, customer reviews, and third-party apps based on browsing and purchase behavior.',
  },
  {
    icon: Radio,
    badge: 'Programmatic Scale',
    title: 'Amazon DSP (Demand-Side Platform)',
    desc: 'Advanced programmatic audio, video, and display inventory across Amazon properties (Prime Video, Twitch, IMDb, Fire TV) and leading web publishers using Amazon exclusive first-party shopper data.',
  },
  {
    icon: Store,
    badge: 'Branded Experience',
    title: 'Amazon Brand Stores',
    desc: 'Multi-page immersive brand storefronts on Amazon without competitor ads. We structure Store navigation, sub-pages, and merchandising to convert Sponsored Brands traffic into higher order value.',
  },
]

export default function Solutions() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Amazon Advertising Solutions We Manage.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            We work across the entire Amazon advertising ecosystem available for your account type, product category, and target marketplace—from entry-level Sponsored Products to enterprise Amazon DSP.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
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

                  <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                    {item.badge}
                  </p>
                  <h3 className="font-heading text-lg sm:text-xl font-medium text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
