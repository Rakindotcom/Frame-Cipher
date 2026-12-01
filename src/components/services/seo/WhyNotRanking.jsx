'use client'

import React from 'react'
import {
  AlertTriangle,
  Search,
  FileX,
  Network,
  ShieldAlert,
  TrendingDown,
} from 'lucide-react'

const reasons = [
  {
    icon: AlertTriangle,
    title: 'Technical & Indexing Problems',
    body: 'Search engines need to access, render, understand, and index your important pages. Crawl issues, incorrect canonical tags, broken redirects, blocked resources, duplicate URLs, rendering problems, or poor site architecture can limit visibility.',
    telemetry: { speed: 'HTTP/2', tag: 'Crawl', score: 'P0' },
  },
  {
    icon: Search,
    title: 'Search Intent Mismatch',
    body: 'A page can target the right keyword but still fail to satisfy the reason behind the search. For example, an informational query may require an educational resource while a commercial query may require a detailed service or product page.',
    telemetry: { speed: 'Query/SERP', tag: 'Intent', score: 'P0' },
  },
  {
    icon: FileX,
    title: 'Weak or Thin Content',
    body: 'Pages with limited useful information may struggle when competing against resources that address the topic more completely. The solution is not simply adding more words. The content needs to answer the query clearly, cover relevant subtopics, and provide a useful experience.',
    telemetry: { speed: 'Topical', tag: 'Depth', score: 'P1' },
  },
  {
    icon: Network,
    title: 'Poor Internal Linking',
    body: 'Important pages need to be discoverable and connected within the website. A weak internal-link structure can make it harder for search engines and users to understand which pages are important and how different topics relate to one another.',
    telemetry: { speed: '< 3 Clicks', tag: 'Topology', score: 'P1' },
  },
  {
    icon: ShieldAlert,
    title: 'Weak Authority & Relevant Links',
    body: 'Competitive searches often require stronger authority signals. Relevant, trustworthy references from other websites can help establish the credibility and importance of a page. Quality matters more than simply increasing backlink volume.',
    telemetry: { speed: 'Contextual', tag: 'Entity', score: 'P0' },
  },
  {
    icon: TrendingDown,
    title: 'Stronger Competition in the SERPs',
    body: 'Your competitors may have stronger content, better site architecture, greater authority, stronger brand signals, or years of accumulated search visibility. A useful SEO strategy identifies those differences instead of assuming that changing a few keywords will solve the problem.',
    telemetry: { speed: 'Domain Gap', tag: 'Market', score: 'P1' },
  },
]

export default function WhyNotRanking() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Left-Aligned H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Why Is Your Website Not Ranking?
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A website can have good products or services and still struggle to gain organic visibility. The cause is rarely just one missing keyword.
          </p>
        </div>

        {/* 6 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <article
                key={index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      DIAG_{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {reason.body}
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
