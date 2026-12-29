'use client'

import React from 'react'
import {
  Search,
  Sparkles,
  AlignLeft,
  Globe,
  Store,
  Layers,
  Database,
  RefreshCw,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    title: 'Product & Buyer Research',
    icon: Search,
    intro: ['We research the product, intended audience, use cases, and buying context before writing.'],
    listHeading: 'Depending on the project, research can include:',
    items: [
      'Product specifications and documentation',
      'Existing product pages',
      'Customer questions and reviews',
      'Competitor product listings',
      'Search behavior and product-related queries',
      'Target audience needs',
      'Product differentiators',
      'Common purchase objections',
    ],
    closing: 'The goal is to understand what matters to the buyer before deciding what the copy should say.',
  },
  {
    title: 'Feature-to-Benefit Copywriting',
    icon: Sparkles,
    intro: [
      'Specifications tell shoppers what a product has. Benefits explain why those specifications matter.',
      'We translate relevant features into clear buyer-facing benefits without inventing claims or overstating product capabilities.',
    ],
    listHeading: 'For example:',
    items: [
      'Feature: Reinforced stitching',
      'Benefit: Built to provide additional support during regular use.',
    ],
    closing: 'The exact messaging depends on the verified product information and intended use.',
  },
  {
    title: 'Product Titles, Summaries & Bullets',
    icon: AlignLeft,
    intro: ['We can write and refine the key copy elements shoppers see while scanning a product page.'],
    listHeading: 'This can include:',
    items: [
      'Product titles',
      'Short product summaries',
      'Key benefit bullets',
      'Feature highlights',
      'Detailed descriptions',
      'Specification introductions',
      'Use-case sections',
      'Care or usage copy',
      'CTA-supporting microcopy',
    ],
    closing: 'The structure depends on the product, platform, and available information.',
  },
  {
    title: 'SEO Product Copy',
    icon: Globe,
    intro: ['Product copy should be useful to shoppers first while also making the product page easier for search engines to understand.'],
    listHeading: 'Our SEO-aware product writing can include:',
    items: [
      'Product-specific keyword research',
      'Search intent analysis',
      'Relevant long-tail queries',
      'Natural keyword integration',
      'SEO-friendly product titles',
      'Heading recommendations',
      'Meta title and meta description recommendations',
      'Internal-link recommendations',
      'Product-page content optimization',
      'Duplicate-content risk review',
    ],
    closing: 'We avoid forcing keywords into copy where they make the description harder to read.',
  },
  {
    title: 'Platform-Specific Product Listings',
    icon: Store,
    intro: ['Product copy does not always work the same way across platforms.'],
    listHeading: 'We adapt the structure and length to the publishing environment, including:',
    items: [
      'Shopify',
      'WooCommerce',
      'Custom ecommerce websites',
      'Amazon',
      'Daraz',
      'Etsy',
      'eBay',
      'Other marketplace listings',
    ],
    closing: 'Platform requirements and content fields can change, so final formatting should follow the applicable requirements at the time of publishing.',
  },
  {
    title: 'Variant & Bundle Descriptions',
    icon: Layers,
    intro: ['Products with multiple variants need consistency without unnecessary repetition.'],
    listHeading: 'We can write or refine copy for:',
    items: [
      'Size variants',
      'Color variants',
      'Model variants',
      'Material variations',
      'Product bundles',
      'Starter kits',
      'Multi-product packs',
      'Gift sets',
    ],
    closing: 'Where variants share the same core product information, we keep common information consistent and emphasize the differences that actually matter. Google also provides product variant structured data guidance for helping search engines understand relationships between product variants.',
  },
  {
    title: 'Bulk Catalog Writing',
    icon: Database,
    intro: ['Large catalogs need a system rather than thousands of disconnected descriptions.'],
    listHeading: 'For bulk projects, we can establish:',
    items: [
      'Product-copy guidelines',
      'Category-specific structures',
      'Brand voice rules',
      'Required product fields',
      'Benefit-mapping rules',
      'Formatting standards',
      'Priority tiers',
      'Review procedures',
    ],
    closing: 'We can then work through the catalog in agreed batches.',
  },
  {
    title: 'Product Copy Refresh & Optimization',
    icon: RefreshCw,
    intro: ['Existing product pages do not always need to be replaced from scratch.'],
    listHeading: 'We can review older descriptions for:',
    items: [
      'Generic or manufacturer-supplied copy',
      'Weak differentiation',
      'Missing buyer benefits',
      'Poor readability',
      'Outdated information',
      'Keyword overuse',
      'Missing product details',
      'Inconsistent brand voice',
      'Weak purchase messaging',
    ],
    closing: 'Where useful, we recommend whether a page needs a full rewrite, targeted revision, or simple content update.',
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What Our Product Description Writing Service Includes
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Discuss a Product Copy Refresh
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {offerings.map((item, idx) => {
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

                  <div className="mt-3 space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-5 font-mono text-xs text-zinc-400">
                    {item.listHeading}
                  </p>

                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.closing}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
