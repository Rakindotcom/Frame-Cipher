'use client'

import React from 'react'
import {
  TrendingDown,
  Filter,
  Sparkles,
  AlertCircle,
  Compass,
  ShoppingBag,
  Users,
  MapPin,
  ShoppingCart,
  Building2,
  Cpu,
  Globe,
} from 'lucide-react'

const audiences = [
  {
    icon: TrendingDown,
    title: 'Businesses With Low Organic Traffic',
    body: 'If your website receives little search traffic, we can identify whether the issue comes from technical limitations, keyword targeting, content coverage, authority, or search demand.',
    telemetry: { speed: 'Audit First', tag: 'Discovery', score: 'P0' },
  },
  {
    icon: Filter,
    title: 'Businesses With Traffic but Few Leads',
    body: 'Traffic alone does not guarantee business growth. We can review search intent, landing pages, content relevance, user experience, and conversion paths to identify where organic visitors may be dropping out.',
    telemetry: { speed: 'CRO Intent', tag: 'Conversion', score: 'P0' },
  },
  {
    icon: Sparkles,
    title: 'New Websites & New Businesses',
    body: 'New websites need a search strategy from the beginning. We can help establish keyword targeting, site architecture, technical foundations, content priorities, and indexing requirements before organic visibility becomes harder to build.',
    telemetry: { speed: 'Architecture', tag: 'Foundational', score: 'P0' },
  },
  {
    icon: AlertCircle,
    title: 'Websites That Have Lost Rankings',
    body: 'A ranking decline can have multiple causes. We investigate the available evidence before recommending recovery work.',
    telemetry: { speed: 'Diagnostic', tag: 'Recovery', score: 'P0' },
  },
  {
    icon: Compass,
    title: 'Businesses Entering New Markets',
    body: 'Businesses expanding into new countries, cities, or customer segments need search strategies built around the new market rather than simply duplicating existing pages.',
    telemetry: { speed: 'Localization', tag: 'Expansion', score: 'P1' },
  },
  {
    icon: ShoppingBag,
    title: 'Businesses Scaling Ecommerce',
    body: 'Growing stores often face more complex problems around product architecture, filters, indexation, category pages, internal linking, and content.',
    telemetry: { speed: 'Catalogs', tag: 'Faceted', score: 'P0' },
  },
  {
    icon: Users,
    title: 'Teams That Need SEO Strategy & Execution',
    body: 'If you have an internal marketing or development team, we can provide strategy, audits, recommendations, implementation support, or ongoing SEO execution based on your needs.',
    telemetry: { speed: 'Co-Pilot', tag: 'Advisory', score: 'P1' },
  },
]

const businessTypes = [
  {
    icon: MapPin,
    title: 'Local & Small Businesses',
    body: 'We focus on service-area searches, local landing pages, Google Business Profile optimization, Google Maps visibility, reviews, citations, service pages, and conversion paths such as calls, forms, and messaging.',
    telemetry: { speed: 'Local Maps', tag: 'Regional', score: 'Active' },
  },
  {
    icon: ShoppingCart,
    title: 'Ecommerce Businesses',
    body: 'Ecommerce SEO focuses on products, categories, commercial search terms, technical architecture, buyer-focused content, internal linking, and product discovery.',
    telemetry: { speed: 'SKU Matrix', tag: 'Transaction', score: 'Active' },
  },
  {
    icon: Building2,
    title: 'B2B & Corporate Websites',
    body: 'B2B searches often involve longer research journeys. We can build visibility around services, solutions, industries, use cases, technical questions, comparison searches, and other topics that support buyers before a sales conversation.',
    telemetry: { speed: 'Lifecycle', tag: 'Long-Tail', score: 'Active' },
  },
  {
    icon: Cpu,
    title: 'SaaS & Startups',
    body: 'SaaS businesses often compete with established websites for valuable searches. We can focus on realistic keyword opportunities, product-led content, comparison pages, solution pages, technical SEO, and scalable content structures.',
    telemetry: { speed: 'Product-Led', tag: 'Comparison', score: 'Active' },
  },
  {
    icon: Globe,
    title: 'International Businesses',
    body: 'International businesses need more than translated pages. We align keyword research, localization, architecture, technical signals, and market-specific content with each target market.',
    telemetry: { speed: 'Hreflang', tag: 'Multi-Region', score: 'Active' },
  },
]

export default function WhoFor() {
  return (
    <div className="border-b border-white/[0.08] bg-[#09090B] text-white">
      {/* SECTION 1: WHO IS OUR SEO SERVICE FOR? */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              Who Is Our SEO Service For?
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Our SEO services can support businesses at different stages of search growth.
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((item, index) => {
              const Icon = item.icon
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.body}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: SEO FOR DIFFERENT BUSINESS TYPES */}
      <section className="border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              SEO for Different Business Types.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              SEO should reflect how your business sells, how customers search, and what the website needs to achieve.
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {type.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {type.body}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
