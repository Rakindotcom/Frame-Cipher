'use client'

import React from 'react'
import {
  Layers,
  ShoppingBag,
  BookOpen,
  MapPin,
  Check,
} from 'lucide-react'

const pageTypes = [
  {
    num: '01',
    icon: Layers,
    title: 'Service & Landing Pages',
    intro:
      'Service pages need to communicate what the business offers while matching commercial search intent.',
    bullets: [
      'Service descriptions',
      'Benefits and capabilities',
      'Target search terms',
      'Headings',
      'FAQs',
      'Trust elements',
      'Internal links',
      'Service-area information',
      'Calls to action',
      'Supporting content',
    ],
    closing:
      'The goal is to make the page useful to someone actively evaluating a service while maintaining natural, search-focused content.',
  },
  {
    num: '02',
    icon: ShoppingBag,
    title: 'Ecommerce Product & Category Pages',
    intro:
      'Ecommerce pages require a balance between search visibility and product discovery. For product and category pages, on-page work can include:',
    bullets: [
      'Product and category titles',
      'Product descriptions',
      'Search-intent alignment',
      'Supporting product information',
      'Internal linking',
      'Image optimization',
      'Product and category headings',
      'Relevant structured data',
      'Buyer-focused content',
      'Related-product connections',
    ],
    closing:
      'We avoid duplicating manufacturer descriptions or creating thin category pages simply to target additional keywords. Broader ecommerce SEO, technical store architecture, and platform-level issues can be handled as part of the relevant ecommerce SEO or technical SEO scope.',
  },
  {
    num: '03',
    icon: BookOpen,
    title: 'Blog & Resource Pages',
    intro:
      'Blog and resource pages should answer the intended query thoroughly while connecting users to relevant parts of the website. We can optimize:',
    bullets: [
      'Search intent',
      'Topic coverage',
      'Article structure',
      'Headings',
      'Supporting questions',
      'Internal links',
      'Author and content context',
      'Metadata',
      'Images',
      'Content freshness',
      'Links to relevant services or products',
    ],
    closing:
      'A useful resource should also support the wider website rather than existing as an isolated article.',
  },
  {
    num: '04',
    icon: MapPin,
    title: 'Local Business Pages',
    intro:
      'Local pages need to communicate both service relevance and geographic context. We can optimize:',
    bullets: [
      'Service and location relevance',
      'Local terminology',
      'Business information',
      'Location-specific content',
      'Internal links',
      'Local FAQs',
      'Service-area sections',
      'Relevant local entities',
      'LocalBusiness structured data where appropriate',
    ],
    closing:
      'We avoid creating near-identical city pages with minimal differences simply to target more locations.',
  },
]

export default function Platforms() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            On-Page SEO for Different Page Types.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Different pages serve different purposes. We adapt on-page optimization to the role each page plays within the website.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {pageTypes.map((p) => {
            const Icon = p.icon
            return (
              <article
                key={p.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {p.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {p.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {p.intro}
                  </p>

                  {p.closing && (
                    <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-400">
                      {p.closing}
                    </p>
                  )}

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                    {p.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-sm font-normal text-zinc-200">
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
