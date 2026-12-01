'use client'

import React from 'react'
import { ShoppingCart, Sparkles, Home, Camera, Check } from 'lucide-react'

const verticals = [
  {
    icon: ShoppingCart,
    title: 'Ecommerce & Product Brands',
    desc: 'Ecommerce is a natural fit for Pinterest when products are visual, discoverable, and easy to connect with a specific need or lifestyle.',
    focusPoints: [
      'Visual product discovery in high-intent search feeds',
      'Merchant catalog integration and Product Groups',
      'Dynamic retargeting for cart abandoners and viewers',
      'Product-page direct routing with ROAS-optimized bidding',
    ],
  },
  {
    icon: Sparkles,
    title: 'Fashion, Beauty & Lifestyle',
    desc: 'Fashion, beauty, and lifestyle consumers turn to Pinterest specifically for visual styling ideas, beauty tutorials, and seasonal wardrobes.',
    focusPoints: [
      'Outfit inspiration and seasonal trend collections',
      'Beauty routines, tutorials, and before-and-after imagery',
      'Lifestyle positioning showing products in natural contexts',
      'Carousel and Idea Pins highlighting multiple use cases',
    ],
  },
  {
    icon: Home,
    title: 'Home, Weddings, Food & DIY',
    desc: 'The heart of Pinterest. Users plan major life events, home renovations, and recipes months before making purchase decisions.',
    focusPoints: [
      'Home decor, furniture, and room makeover showcases',
      'Wedding planning, bridal registries, and event services',
      'Food, recipes, entertaining, and seasonal culinary guides',
      'Search-oriented keyword targeting paired with seasonal timing',
    ],
  },
  {
    icon: Camera,
    title: 'Service & Visually Driven Businesses',
    desc: 'Pinterest is not limited to ecommerce. Service businesses with a strong visual, project-based, or planning component achieve high lead quality.',
    focusPoints: [
      'Interior design studios and architectural practices',
      'Wedding photography, bespoke catering, and event planning',
      'Travel destinations, luxury retreats, and resort packages',
      'Pre-qualification lead gen forms capturing project scope',
    ],
  },
]

export default function BusinessTypes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Pinterest Ads Strategy for Different Business Types.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Pinterest does not fit every business in the same way. We adapt campaign structure, creative formats, and bidding around how customers discover, research, save, and buy in each industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {verticals.map((v, vIdx) => {
            const Icon = v.icon
            return (
              <div
                key={v.title}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{vIdx + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {v.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {v.desc}
                  </p>
                </div>

                <ul className="mt-5 border-t border-white/[0.06] pt-4 space-y-2.5">
                  {v.focusPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
