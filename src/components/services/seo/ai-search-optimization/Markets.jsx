'use client'

import React from 'react'
import { Check, Download, Star, Activity } from 'lucide-react'

const marketBlocks = [
  {
    title: 'AI Search Optimization for Bangladeshi Businesses',
    speed: 'Local LLM Intent',
    tag: 'Dhaka HQ',
    score: 'Native Context',
    body: 'Bangladeshi businesses may need to establish stronger visibility around:',
    points: [
      'Local businesses',
      'Ecommerce brands',
      'Professional services',
      'B2B companies',
      'Export businesses',
      'Expert-led brands',
      'Local and national search queries',
    ],
    closing:
      'We assess how the business is described across its website and relevant external sources, then identify opportunities to improve visibility and accuracy within AI-driven search.',
  },
  {
    title: 'International AI Search Optimization',
    speed: 'Multi-Country',
    tag: 'Tier-1 Markets',
    score: 'Global Citations',
    body: 'For businesses targeting markets outside Bangladesh, we research how AI search visibility varies by:',
    points: [
      'Country',
      'Language',
      'Search intent',
      'Competitor',
      'Product or service',
      'Market expectations',
      'Source ecosystem',
    ],
    closing:
      'This helps identify whether the same brand information remains useful and accurate across different markets.',
  },
  {
    title: 'Multi-Market AI Visibility',
    speed: 'Cross-Border',
    tag: 'Hreflang & GEO',
    score: 'Regional Coverage',
    body: 'International businesses may need separate visibility testing for different countries and languages.',
    lead: 'We can compare:',
    points: [
      'Brand mentions',
      'Competitor presence',
      'Frequently cited sources',
      'Query coverage',
      'Regional content gaps',
      'Market-specific opportunities',
    ],
    closing:
      'This provides a clearer picture of where AI visibility is strong and where further work may be needed.',
  },
]

const marketTokens = [
  'Bangladesh',
  'Dhaka HQ',
  'United States',
  'United Kingdom',
  'Australia & Canada',
  'United Arab Emirates',
  '20+ Global Markets',
]

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Bangladesh &amp; International Markets.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            AI search behavior varies by language, market, industry, and query type. Framecipher
            provides AI Search Optimization for businesses in Bangladesh and international markets,
            adapting research and implementation to the audience and geographic markets being
            targeted.
          </p>
        </div>

        {/* 3 Market Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {marketBlocks.map((item, index) => (
            <div
              key={item.title}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-purple-600 tracking-wider uppercase">
                  Market 0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.body}
                </p>

                {item.lead && (
                  <p className="mt-4 text-xs font-mono uppercase tracking-wider text-zinc-400">
                    {item.lead}
                  </p>
                )}

                <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs sm:text-sm text-zinc-300">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 mt-0.5 text-emerald-400 shrink-0" strokeWidth={2.5} />
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modality B Nuxt Module Telemetry Footer */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Download className="h-3 w-3 text-zinc-400" />
                    <span>{item.speed}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-zinc-400" />
                    <span>{item.tag}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Activity className="h-3 w-3 text-purple-600" />
                    <span>{item.score}</span>
                  </span>
                </div>
                <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
                  <span>&gt;_</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Geo Market Coverage Bar (§13) */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 font-mono text-xs text-zinc-300">
            {marketTokens.map((token) => (
              <div key={token} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-600 shrink-0" />
                <span>{token}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
