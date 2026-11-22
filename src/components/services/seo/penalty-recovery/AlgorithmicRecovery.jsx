'use client'

import React from 'react'
import {
  Clock,
  BarChart2,
  FileText,
  Cpu,
  Search,
  Activity,
  Download,
  Star,
} from 'lucide-react'

const analyses = [
  {
    title: 'Update Timing & Impact Correlation',
    icon: Clock,
    body: 'We compare the timing of your traffic and ranking changes with relevant Google updates and major site changes.',
    closing:
      'Timing alone does not prove causation, so we combine update correlation with page-level, query-level, technical, and competitive analysis.',
    speed: 'Timing Matrix',
    tag: 'Algorithm',
    score: 'Correlation',
  },
  {
    title: 'Page & Query-Level Loss Analysis',
    icon: BarChart2,
    body: 'We identify which URLs and search queries experienced the largest changes.',
    closing:
      'This can include comparing clicks, impressions, average position, CTR, country, device, search intent, content type, and affected topic groups to determine where the decline is concentrated.',
    speed: 'URL Matrix',
    tag: 'Query Level',
    score: 'Loss Mapped',
  },
  {
    title: 'Content Quality & People-First Assessment',
    icon: FileText,
    body: 'We review the pages that lost visibility for usefulness, originality, completeness, search intent alignment, first-hand value, and overall content quality.',
    closing:
      'The objective is not to add content simply because rankings dropped. It is to determine what users and search results now appear to value more clearly.',
    speed: 'Quality Audit',
    tag: 'People-First',
    score: 'Intent Depth',
  },
  {
    title: 'Technical & UX Validation',
    icon: Cpu,
    body: 'We validate technical foundations that may have contributed to the decline, including indexing, crawlability, page accessibility, redirects, canonicalization, internal links, performance, mobile usability, and other relevant implementation issues.',
    closing: '',
    speed: 'Tech Audit',
    tag: 'Crawlability',
    score: 'Valid Signals',
  },
  {
    title: 'Competitor & SERP Reassessment',
    icon: Search,
    body: 'We compare affected queries against current search results to identify meaningful differences in content depth, topical coverage, intent satisfaction, structure, credibility signals, and SERP features.',
    closing:
      'This helps separate genuine site weaknesses from broader changes in the competitive search landscape.',
    speed: 'SERP Audit',
    tag: 'Competitors',
    score: 'Gap Analysis',
  },
  {
    title: 'Recovery Monitoring & Reassessment',
    icon: Activity,
    body: 'Algorithmic recovery is not a one-time submission.',
    closing:
      'We monitor the changes made, measure affected pages and queries over time, and reassess the strategy as additional search data becomes available. Google notes that improvements after major ranking changes may take time to be reflected, so recovery should be measured through sustained trends rather than a single day’s ranking movement.',
    speed: 'Trend Radar',
    tag: 'Monitoring',
    score: 'Sustained Lift',
  },
]

export default function AlgorithmicRecovery() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Google Traffic Drop &amp; Algorithmic Recovery.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Update-related and technical traffic declines follow a different recovery path from manual actions, one built around empirical analysis, systemic improvement, and measured reassessment.
          </p>
        </div>

        {/* 6 Analyses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analyses.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Analysis 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                      <span>{item.score}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20 shrink-0">
                    <span>&gt;_</span>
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
