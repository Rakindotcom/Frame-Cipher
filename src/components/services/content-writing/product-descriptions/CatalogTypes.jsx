'use client'

import React from 'react'
import {
  Shirt,
  Sparkles,
  Cpu,
  Home,
  Building2,
  Check,
} from 'lucide-react'

const catalogs = [
  {
    title: 'Fashion & Lifestyle Products',
    icon: Shirt,
    intro: 'Copy can focus on:',
    items: ['Material', 'Fit', 'Style', 'Occasion', 'Comfort', 'Care', 'Sizing', 'Design details'],
  },
  {
    title: 'Beauty & Personal Care',
    icon: Sparkles,
    intro: 'Copy can focus on:',
    items: [
      'Product purpose',
      'Ingredients provided by the brand',
      'Intended use',
      'Skin or hair concerns where appropriate',
      'Application instructions',
      'Product format',
      'Verified product benefits',
    ],
    closing: 'We avoid unsupported medical or performance claims.',
  },
  {
    title: 'Electronics & Accessories',
    icon: Cpu,
    intro: 'Copy can emphasize:',
    items: [
      'Compatibility',
      'Specifications',
      'Connectivity',
      'Included components',
      'Use cases',
      'Dimensions',
      'Power requirements',
      'Key differentiators',
    ],
  },
  {
    title: 'Home & Consumer Products',
    icon: Home,
    intro: 'Descriptions can focus on:',
    items: [
      'Practical use',
      'Materials',
      'Dimensions',
      'Capacity',
      'Setup',
      'Maintenance',
      'Intended environment',
    ],
  },
  {
    title: 'B2B & Technical Products',
    icon: Building2,
    intro: 'Technical products often require more precise copy. We can structure descriptions around:',
    items: [
      'Specifications',
      'Applications',
      'Compatibility',
      'Operating requirements',
      'Materials',
      'Technical benefits',
      'Industries or use cases',
    ],
    closing: 'Technical claims are written from the information supplied or verified during research.',
  },
]

export default function CatalogTypes() {
  return (
    <section
      id="catalog-types"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Product Descriptions for Different Catalog Types
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {catalogs.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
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

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-zinc-300">{item.intro}</p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                      {item.closing}
                    </p>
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
