'use client'

import React from 'react'
import { Check, Search } from 'lucide-react'

const seoFeatures = [
  'Search-friendly URL structures',
  'Page titles and descriptions',
  'Dynamic metadata',
  'Open Graph metadata',
  'Canonical URL handling',
  'XML sitemap configuration',
  'Robots directives',
  'Structured data where appropriate',
  'Semantic HTML',
  'Internal linking',
  'SEO-friendly rendering decisions',
  'Image optimization',
  'Redirect planning during migrations',
]

export default function SeoArchitecture() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js SEO Architecture.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            SEO should be considered during architecture, especially when organic search is an important acquisition channel. Our Next.js SEO foundation can include:
          </p>
        </div>

        {/* Modality B Container Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <Search className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              Technical SEO Foundations
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {seoFeatures.map((seo, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-sm font-normal text-zinc-200 leading-snug">{seo}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
              Next.js provides built-in capabilities for metadata and different rendering approaches, which can be used as part of a broader technical SEO strategy. Content quality, search intent, competition, authority, and ongoing optimization remain essential.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
