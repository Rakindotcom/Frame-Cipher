'use client'

import React from 'react'
import {
  ShoppingBag,
  Layers,
  MousePointerClick,
  Search,
  TrendingUp,
  Store,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const types = [
  {
    type: 'Product Description',
    icon: ShoppingBag,
    purpose: 'Explain and sell one specific product',
  },
  {
    type: 'Category Page Content',
    icon: Layers,
    purpose: 'Help shoppers understand and navigate a product group',
    href: '/services/content-writing/website-content',
    cta: 'Explore Website Content Writing',
  },
  {
    type: 'Landing Page Copy',
    icon: MousePointerClick,
    purpose: 'Support a specific campaign or conversion goal',
    href: '/services/content-writing/landing-page-copy',
    cta: 'Explore Landing Page Copy',
  },
  {
    type: 'SEO Blog Content',
    icon: Search,
    purpose: 'Capture informational or commercial search demand',
    href: '/services/content-writing/seo-blog-writing',
    cta: 'Explore SEO & Blog Writing',
  },
  {
    type: 'Sales Copy',
    icon: TrendingUp,
    purpose: 'Build a persuasive argument across different formats',
    href: '/services/content-writing/sales-copywriting',
    cta: 'Explore Sales Copywriting',
  },
  {
    type: 'Product Listing Copy',
    icon: Store,
    purpose: "Present product information within a marketplace's format",
  },
]

export default function VsOtherContent() {
  return (
    <section
      id="vs-other-content"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Product Description Writing vs Other Ecommerce Content
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Product Description Writing is focused on the individual product and the purchase decision around it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {types.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.type}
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
                    {item.type}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.purpose}
                  </p>
                </div>

                {item.href && (
                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <PosterButton href={item.href} variant="outline">
                      {item.cta}
                    </PosterButton>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
