'use client'

import React from 'react'
import { MapPin, Globe2, Building2, Compass, Check } from 'lucide-react'

const marketBlocks = [
  {
    title: 'International SEO for Bangladeshi Businesses',
    icon: MapPin,
    body: 'Bangladeshi businesses entering overseas markets often need more than translated content. They may need new keyword research, market-specific landing pages, international site architecture, localization, technical implementation, and authority development.',
    points: ['USA', 'UK', 'UAE', 'Australia', 'European markets', 'Other priority export or service markets'],
    note: 'The strategy depends on the business model, target audience, product or service, competition, and market opportunity.',
  },
  {
    title: 'Expanding From Bangladesh Into Global Markets',
    icon: Globe2,
    body: 'Moving from a Bangladesh-focused website to a multi-market website should be planned before large amounts of international content are published. We can help define:',
    points: [
      'Priority markets',
      'Country and language targeting',
      'URL architecture',
      'Keyword mapping',
      'Localization requirements',
      'Hreflang implementation',
      'Internal linking',
      'Technical SEO',
      'Authority-building priorities',
      'Market-level reporting',
    ],
    note: 'This creates an international SEO foundation that can expand without forcing the business to rebuild its website structure later.',
  },
  {
    title: 'SEO for Businesses Already Operating Internationally',
    icon: Building2,
    body: 'International businesses may already have country folders, language versions, subdomains, or separate domains but still face technical and performance problems. We can review existing setups for:',
    points: [
      'Wrong regional pages ranking',
      'Hreflang errors',
      'Canonical conflicts',
      'Weak localization',
      'Duplicate regional content',
      'Poor internal linking',
      'Indexation problems',
      'Migration risks',
      'Uneven market performance',
    ],
    note: 'The goal is to improve the existing international structure rather than automatically replacing it.',
  },
  {
    title: 'Market-Specific Strategies Across Regions',
    icon: Compass,
    body: 'Different countries can require different SEO priorities. A market may differ in:',
    points: [
      'Search terminology',
      'Competition',
      'Content expectations',
      'SERP behavior',
      'Buying intent',
      'Language',
      'Currency',
      'User expectations',
      'Local authority',
    ],
    note: 'We therefore build market strategies around actual search conditions instead of applying identical SEO recommendations to every country.',
  },
]

export default function Markets() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Bangladesh &amp; International Markets.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Framecipher works with businesses in Bangladesh as well as companies targeting multiple international markets. Our international SEO approach can support both businesses starting their first overseas expansion and companies that already operate across several countries.
          </p>
        </div>

        {/* 4 Market Blocks Grid - Modality B */}
        <div className="grid gap-6 md:grid-cols-2">
          {marketBlocks.map((block, index) => {
            const Icon = block.icon
            return (
              <div
                key={block.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Focus 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                    {block.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {block.body}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {block.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{point}</span>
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
