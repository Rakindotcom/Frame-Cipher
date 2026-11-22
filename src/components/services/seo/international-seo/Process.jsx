'use client'

import React from 'react'
import {
  Search,
  Compass,
  Network,
  Code2,
  Languages,
  Link2,
  BarChart3,
  Check,
} from 'lucide-react'

const steps = [
  {
    title: 'Market & Demand Assessment',
    icon: Search,
    body: 'We start by defining where you want to grow and which markets deserve priority. We review:',
    points: [
      'Target countries',
      'Target languages',
      'Search demand',
      'Competition',
      'Commercial opportunity',
      'Existing organic visibility',
      'Expansion priorities',
      'Business relevance',
    ],
    note: 'This establishes the foundation for the international SEO roadmap.',
  },
  {
    title: 'Competitor & Opportunity Analysis',
    icon: Compass,
    body: 'Next, we compare search results and competitors across priority markets. We identify:',
    points: [
      'Market-specific competitors',
      'Keyword opportunities',
      'Content gaps',
      'Backlink gaps',
      'SERP patterns',
      'Ranking page types',
      'Commercial opportunities',
      'Market-specific content requirements',
    ],
    note: 'The findings shape a strategy that reflects the actual search environment in each target market.',
  },
  {
    title: 'Architecture & Technical Planning',
    icon: Network,
    body: 'Before scaling localized content, we define how the website should be structured. We determine:',
    points: [
      'URL conventions',
      'Country and language hierarchy',
      'Internal linking logic',
      'Sitemap organization',
      'Canonical relationships',
      'Hreflang requirements',
      'Indexation rules',
      'Migration considerations',
    ],
    note: 'This creates a technical framework that can support additional markets without unnecessary restructuring.',
  },
  {
    title: 'Hreflang & Site Implementation',
    icon: Code2,
    body: 'Once the structure is defined, we implement the relevant international signals. This may include:',
    points: [
      'Hreflang mapping',
      'HTML annotations',
      'HTTP headers where appropriate',
      'XML sitemap annotations',
      'Canonicals',
      'Internal links',
      'Redirects',
      'Indexation checks',
    ],
    note: 'Each implementation is validated against the actual website structure rather than applied as a generic template.',
  },
  {
    title: 'Localization & Content Execution',
    icon: Languages,
    body: 'We then adapt the website to the search behavior and expectations of each target market. This can involve:',
    points: [
      'Market-specific keyword research',
      'Page mapping',
      'Content localization',
      'On-page optimization',
      'Regional landing pages',
      'Product or service localization',
      'Supporting content',
      'Internal-link optimization',
    ],
    note: 'The objective is useful, market-relevant content that remains aligned with the wider international architecture.',
  },
  {
    title: 'Authority Building & Market Expansion',
    icon: Link2,
    body: 'Once the technical and content foundation is established, we identify opportunities to build authority in priority markets. This can include:',
    points: [
      'Local link opportunities',
      'Digital PR',
      'Industry outreach',
      'Relevant publications',
      'Content promotion',
      'Partnerships',
      'Competitor backlink analysis',
    ],
    note: 'As your business expands, the same framework can be applied to additional markets without treating every new country as an entirely separate SEO project.',
  },
  {
    title: 'Measurement & Continuous Optimization',
    icon: BarChart3,
    body: 'We monitor each market and use performance data to guide the next stage of work. We look for:',
    points: [
      'Strong-performing markets',
      'Underperforming markets',
      'New keyword opportunities',
      'Technical problems',
      'Content gaps',
      'Authority gaps',
      'Conversion opportunities',
      'Emerging market opportunities',
    ],
    note: 'The strategy evolves as search performance, competition, and business priorities change.',
  },
]

export default function Process() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Approach International SEO.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Our process moves from market research to technical planning, implementation, localization, authority development, and continuous measurement.
          </p>
        </div>

        {/* 7-Step Blueprint Matrix Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Sprint 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {step.points.map((point, pIdx) => (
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
