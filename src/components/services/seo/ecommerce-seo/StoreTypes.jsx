'use client'

import React from 'react'
import { Store, Database, LayoutGrid, Globe, Check } from 'lucide-react'

const storeTypes = [
  {
    title: 'Small & Growing Online Stores',
    icon: Store,
    body: 'Smaller stores usually need focused optimization rather than hundreds of individual SEO tasks. We prioritize:',
    points: [
      'Important categories',
      'Best-selling products',
      'Commercial keywords',
      'Technical foundations',
      'Internal linking',
      'Product content',
      'High-value content opportunities',
    ],
    note: 'This creates a stronger foundation as the catalog grows.',
  },
  {
    title: 'Large Product Catalogs',
    icon: Database,
    body: 'Large catalogs require scalable SEO systems. We focus on:',
    points: [
      'Catalog architecture',
      'Crawl efficiency',
      'Indexation',
      'Faceted navigation',
      'Templates',
      'Internal linking',
      'Product prioritization',
      'Category structure',
      'Duplicate management',
      'Scalable content optimization',
    ],
    note: 'The goal is to improve large sections of the catalog without treating every URL as an isolated project.',
  },
  {
    title: 'Multi-Category Ecommerce Stores',
    icon: LayoutGrid,
    body: 'Stores with several product categories need clear commercial and topical organization. We structure SEO around:',
    points: [
      'Primary categories',
      'Subcategories',
      'Product groups',
      'Brand relationships',
      'Search intent',
      'Supporting content',
      'Internal links',
    ],
    note: 'This helps reduce overlap between pages targeting similar searches.',
  },
  {
    title: 'International Ecommerce Stores',
    icon: Globe,
    body: 'Selling across multiple countries introduces additional SEO requirements. We can plan for:',
    points: [
      'Country-specific search intent',
      'International keyword research',
      'Regional landing pages',
      'Language targeting',
      'Hreflang implementation',
      'Country-specific content',
      'Currency and product information',
      'International site architecture',
      'Duplicate regional content',
    ],
    note: 'The right setup depends on your target countries, languages, domains, and ecommerce platform.',
  },
]

export default function StoreTypes() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Store Scale &amp; Scope // Tailored Strategy
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Ecommerce SEO for Different Store Types.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Your catalog size, business model, and target market affect how your ecommerce SEO strategy should be structured.
          </p>
        </div>

        {/* 4 Store Types Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2">
          {storeTypes.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
