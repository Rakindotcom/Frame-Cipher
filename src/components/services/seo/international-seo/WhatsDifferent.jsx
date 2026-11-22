'use client'

import React from 'react'
import { Compass, Network, Cpu, ShieldCheck, Check } from 'lucide-react'

const factors = [
  {
    title: 'Every Market Has Different Search Demand',
    icon: Compass,
    body: [
      'People in different countries do not always search for the same product, service, or solution in the same way.',
      'Search volume, terminology, competition, seasonality, and commercial intent can vary by market. Even when the language is the same, the words and phrases people use may differ.',
    ],
    groups: [
      {
        label: 'We evaluate:',
        points: [
          'Country-level search demand',
          'Keyword variations',
          'Commercial and transactional intent',
          'Informational search behavior',
          'Regional terminology',
          'Spelling differences',
          'Seasonal patterns',
          'SERP differences',
          'Competitor visibility',
          'Content opportunities',
        ],
      },
    ],
    note: 'This helps determine which existing pages can be adapted, which pages require deeper localization, and where entirely new content is justified.',
  },
  {
    title: 'One Site Can Serve Multiple Countries or Languages',
    icon: Network,
    body: [
      'International websites can use different structures depending on the business model, target markets, technical resources, existing authority, and long-term expansion plans.',
    ],
    groups: [
      {
        label: 'Common approaches include:',
        points: [
          'Country-code top-level domains',
          'Country or language subdirectories',
          'Subdomains',
          'Language directories',
          'Country-language combinations',
        ],
      },
      {
        label: 'There is no universal structure that works for every business. We consider:',
        points: [
          'Number of target markets',
          'Number of languages',
          'Existing domain authority',
          'Brand structure',
          'Technical resources',
          'Content requirements',
          'Migration complexity',
          'Maintenance requirements',
          'Future expansion plans',
        ],
      },
    ],
    note: 'The goal is to choose a structure that is clear for users, manageable for your team, and scalable as new markets are added.',
  },
  {
    title: 'Technical Signals Must Align Across Markets',
    icon: Cpu,
    body: [
      'International SEO becomes more complex when regional and language versions send inconsistent signals.',
      'Canonical URLs, hreflang annotations, XML sitemaps, internal links, redirects, indexation rules, and localized content should support the same targeting strategy.',
    ],
    groups: [
      {
        label: 'We review how these elements work together across:',
        points: [
          'Regional URLs',
          'Language versions',
          'Hreflang',
          'Canonicals',
          'Internal links',
          'XML sitemaps',
          'Robots directives',
          'Indexation',
          'Redirects',
          'Structured data',
          'Page performance',
        ],
      },
    ],
    note: 'The objective is to create a clear relationship between international versions so search engines can better understand which pages serve which audiences.',
  },
  {
    title: 'Local Authority Matters in Each Target Market',
    icon: ShieldCheck,
    body: [
      'A website can have strong overall authority and still face different competitive conditions in another country.',
      'Local competitors may have stronger market-specific content, more relevant industry coverage, established publications, or stronger relationships within their market.',
    ],
    groups: [
      {
        label: 'Our international authority strategy can include:',
        points: [
          'Country-specific backlink research',
          'Relevant industry publications',
          'Regional digital PR',
          'Local outreach',
          'Competitor backlink analysis',
          'Market-specific content promotion',
          'Relevant partnerships and resource opportunities',
        ],
      },
    ],
    note: 'The focus is on building relevant authority around the markets and topics that support your growth strategy.',
  },
]

export default function WhatsDifferent() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What Makes International SEO Different.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            International SEO introduces challenges that a single-market website may never face. One website can serve different countries, languages, currencies, search behaviors, and competitive environments at the same time.
          </p>
        </div>

        {/* 4 Multi-Market Factors Grid - Modality B */}
        <div className="grid gap-6 md:grid-cols-2">
          {factors.map((factor, index) => {
            const Icon = factor.icon
            return (
              <div
                key={factor.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Factor 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                    {factor.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {factor.body.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {factor.groups.map((group, gIdx) => (
                    <div key={gIdx} className="mt-5">
                      {group.label && (
                        <p className="font-mono text-xs uppercase tracking-wider text-purple-400 mb-2">
                          {group.label}
                        </p>
                      )}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-white/[0.06] pt-3 text-xs text-zinc-300">
                        {group.points.map((point, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span className="leading-snug">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
