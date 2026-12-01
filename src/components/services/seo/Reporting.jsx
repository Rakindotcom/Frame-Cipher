'use client'

import React from 'react'
import {
  Search,
  BarChart3,
  MapPin,
  TrendingUp,
  Bot,
  Database,
} from 'lucide-react'

const reportItems = [
  'Organic clicks and impressions',
  'Keyword and page-level ranking movement',
  'Branded and non-branded search visibility',
  'Organic traffic trends',
  'Organic leads and conversions',
  'Ecommerce actions and revenue where tracking is available',
  'Indexed pages and technical health',
  'Backlink and authority development',
  'Local search visibility',
  'Content performance',
  'Completed SEO work',
  'New issues and recommended priorities',
]

const dataSources = [
  {
    icon: Search,
    title: 'Google Search Console',
    body: 'For search visibility, indexing, queries, and page performance.',
    telemetry: { speed: 'API Sync', tag: 'First-Party', score: 'P0' },
  },
  {
    icon: BarChart3,
    title: 'Google Analytics 4',
    body: 'For website behavior and conversion measurement.',
    telemetry: { speed: 'Event Stream', tag: 'Attribution', score: 'P0' },
  },
  {
    icon: MapPin,
    title: 'Google Business Profile',
    body: 'For local search and business-profile insights.',
    telemetry: { speed: 'Local Maps', tag: 'Regional', score: 'P0' },
  },
  {
    icon: TrendingUp,
    title: 'Google Trends',
    body: 'For search-interest patterns and topic research.',
    telemetry: { speed: 'Query Pulse', tag: 'Demand', score: 'P1' },
  },
  {
    icon: Bot,
    title: 'Crawling Tools',
    body: 'For technical SEO and website architecture analysis.',
    telemetry: { speed: 'Log & DOM', tag: 'Architecture', score: 'P0' },
  },
  {
    icon: Database,
    title: 'Third-Party SEO Platforms',
    body: 'For keyword, competitor, backlink, and SERP research.',
    telemetry: { speed: 'Index Crawl', tag: 'Market SERP', score: 'P1' },
  },
]

export default function Reporting() {
  return (
    <div className="border-b border-white/[0.08] bg-[#09090B] text-white">
      {/* SECTION 1: SEO REPORTING & PERFORMANCE TRACKING */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              SEO Reporting &amp; Performance Tracking.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              SEO reporting should make it easy to understand what changed, what is working, and what should happen next. Depending on the project and available access, reporting can cover:
            </p>
          </div>

          {/* 12 Report Items Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {reportItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#121214] p-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-purple-600">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span className="text-sm font-medium text-white">{item}</span>
              </div>
            ))}
          </div>

          {/* Reporting Takeaways Split */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Where appropriate, we use Google Search Console, Google Analytics 4, Google Business Profile, and relevant SEO platforms to connect search performance with website activity.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                The purpose of reporting is not to create a longer spreadsheet. It is to make the next SEO decision clearer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SEO TOOLS & DATA SOURCES */}
      <section className="border-t border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Pure Left-Aligned Header */}
          <div className="mb-14 max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
              SEO Tools &amp; Data Sources We Use.
            </h2>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              SEO tools are useful when they help answer a specific business or search question. Depending on the project, our analysis may use:
            </p>
          </div>

          {/* Symmetrical Grid of Modality B Data Source Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dataSources.map((tool, index) => {
              const Icon = tool.icon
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
                      {tool.title}
                    </h3>

                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {tool.body}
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
