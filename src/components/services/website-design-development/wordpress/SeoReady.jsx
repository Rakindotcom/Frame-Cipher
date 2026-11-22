'use client'

import React from 'react'
import { Search, FileText, Network, Code, Gauge, ArrowRightLeft, BarChart3 } from 'lucide-react'

const seoFeatures = [
  {
    tag: 'SEO 01',
    icon: Search,
    title: 'Search-Friendly Site Architecture',
    description: 'Organize pages, categories, navigation, and internal links so users and search engines can understand the relationship between important content.',
  },
  {
    tag: 'SEO 02',
    icon: FileText,
    title: 'Metadata & Heading Structure',
    description: 'Configure relevant title tags, meta descriptions, headings, and indexation settings based on the agreed project scope.',
  },
  {
    tag: 'SEO 03',
    icon: Network,
    title: 'XML Sitemap & Indexation',
    description: 'Review sitemap generation, indexation controls, canonical URLs, and other technical foundations that help search engines crawl the site effectively.',
  },
  {
    tag: 'SEO 04',
    icon: Code,
    title: 'Schema Markup',
    description: 'Implement relevant structured data where appropriate for businesses, articles, products, services, organizations, or other supported content types.',
  },
  {
    tag: 'SEO 05',
    icon: Gauge,
    title: 'Image & Performance Optimization',
    description: 'Optimize media, page structure, scripts, and other performance factors that affect usability and search experience.',
  },
  {
    tag: 'SEO 06',
    icon: ArrowRightLeft,
    title: 'Redirects & SEO Preservation',
    description: 'For redesigns and migrations, review old URLs and implement appropriate redirects where needed to help preserve existing search value.',
  },
  {
    tag: 'SEO 07',
    icon: BarChart3,
    title: 'Search Console & Analytics',
    description: 'Set up or connect relevant Google tools where included in the project scope so the site can be monitored after launch.',
  },
]

export default function SeoReady() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            SEO-Ready WordPress Development.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            A WordPress website should provide a strong technical foundation for ongoing SEO work. We consider search structure during development rather than treating SEO as an afterthought.
          </p>
        </div>

        {/* Modality E: Editorial Divided Rows with Hairlines */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {seoFeatures.map((seo, idx) => {
            const Icon = seo.icon
            const indexLabel = String(idx + 1).padStart(2, '0')
            return (
              <div
                key={idx}
                className="group py-8 transition-colors duration-200 hover:bg-white/[0.02]"
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center md:gap-8">
                  {/* Col 1-2: Bare Icon + Monospace Index */}
                  <div className="md:col-span-2 flex items-center gap-4">
                    <Icon className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {indexLabel}
                    </span>
                  </div>
                  {/* Col 3-6: Headline */}
                  <div className="md:col-span-4">
                    <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                      {seo.title}
                    </h3>
                  </div>
                  {/* Col 7-12: Description */}
                  <div className="md:col-span-6">
                    <p className="text-sm leading-relaxed text-zinc-300 sm:text-base font-normal">
                      {seo.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
