'use client'

import React from 'react'
import {
  Search,
  FileText,
  Link2,
  Code2,
  Layers,
  Check,
} from 'lucide-react'

const seoBlocks = [
  {
    title: 'Product Search Intent & Keyword Research',
    icon: Search,
    intro: 'We identify relevant terms based on how potential buyers search for the product.',
    listHeading: 'Depending on the product, this can include:',
    items: [
      'Product names',
      'Product types',
      'Features',
      'Materials',
      'Use cases',
      'Compatibility terms',
      'Size-related searches',
      'Problem-based searches',
      'Long-tail commercial queries',
    ],
  },
  {
    title: 'Titles, Headings & Metadata',
    icon: FileText,
    intro: 'Where included in the project scope, we can provide recommendations or copy for:',
    items: [
      'Product titles',
      'H1 headings',
      'Supporting headings',
      'Meta titles',
      'Meta descriptions',
      'Short descriptions',
    ],
    closing: 'The goal is to make the product page clear for both shoppers and search engines.',
  },
  {
    title: 'Internal-Link Recommendations',
    icon: Link2,
    intro: 'Relevant internal links can help shoppers discover related products, categories, guides, and supporting information.',
    listHeading: 'Depending on the catalog, we can recommend links between:',
    items: [
      'Product pages',
      'Category pages',
      'Related products',
      'Buying guides',
      'Product comparisons',
      'Supporting blog content',
    ],
  },
  {
    title: 'Product Structured Data Coordination',
    icon: Code2,
    intro: 'Product structured data can help eligible ecommerce pages provide Google with product information such as price, availability, ratings, and other supported attributes. Google supports Product structured data for product snippets and merchant listing experiences.',
    closing: 'We can provide structured-data recommendations as part of an SEO-focused product-page project. Implementation should be handled and validated on the website so the markup accurately represents the visible product information.',
  },
  {
    title: 'Variant & Duplicate-Content Considerations',
    icon: Layers,
    intro: 'Products with multiple sizes, colors, models, or other variants need careful handling. We review whether the copy, URLs, and product relationships are being presented consistently and whether unnecessary repetition can be reduced.',
    closing: 'For variant-heavy catalogs, Google provides specific guidance for ProductGroup and Product structured data.',
  },
]

export default function ProductSeo() {
  return (
    <section
      id="product-seo"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Product Page SEO Without Keyword Stuffing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Product-page SEO requires more than inserting a product name several times.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {seoBlocks.map((item, idx) => {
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

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {item.items && (
                    <div className="mt-4">
                      {item.listHeading && <p className="font-mono text-xs text-zinc-400">{item.listHeading}</p>}
                      <ul className="mt-2.5 space-y-1.5 border-t border-white/[0.06] pt-3">
                        {item.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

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
