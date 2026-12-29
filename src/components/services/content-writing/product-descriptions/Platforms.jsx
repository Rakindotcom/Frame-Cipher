'use client'

import React from 'react'
import { Store, ShoppingBag, Globe, Layers, Check } from 'lucide-react'

const platforms = [
  {
    title: 'Shopify & WooCommerce',
    icon: Store,
    intro: 'We write product copy for independent ecommerce stores that need:',
    items: [
      'Product titles',
      'Short descriptions',
      'Detailed descriptions',
      'Feature bullets',
      'Benefits',
      'Specifications',
      'SEO-aware copy',
      'Category-specific formatting',
    ],
  },
  {
    title: 'Amazon',
    icon: ShoppingBag,
    intro: 'Amazon listings require platform-specific formatting and compliance with applicable listing requirements. Depending on the scope, we can work on:',
    items: [
      'Product titles',
      'Bullet points',
      'Product descriptions',
      'Keyword-aware listing copy',
      'Benefit-led messaging',
      'Product-detail consistency',
    ],
  },
  {
    title: 'Daraz & Other Marketplaces',
    icon: Globe,
    intro: 'Marketplace listings often require concise information that works within predefined fields. We adapt product copy to the relevant marketplace structure rather than copying the website version directly.',
  },
  {
    title: 'Etsy, eBay & Other Platforms',
    icon: Layers,
    intro: 'Different marketplaces have different audiences and content conventions. We can adapt the same verified product information into platform-appropriate copy while keeping core product facts consistent.',
  },
]

export default function Platforms() {
  return (
    <section
      id="platforms"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Product Description Writing for Different Platforms
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {platforms.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {item.items && (
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                      {item.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
