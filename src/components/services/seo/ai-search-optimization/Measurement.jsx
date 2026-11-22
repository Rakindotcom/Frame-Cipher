'use client'

import React from 'react'
import {
  Activity,
  FileText,
  BarChart2,
  Search,
  CheckCircle,
  TrendingUp,
  Check,
  Download,
  Star,
} from 'lucide-react'

const measurements = [
  {
    title: 'AI Citation & Mention Coverage',
    icon: Activity,
    speed: 'Weekly',
    tag: 'Attribution',
    score: 'Citations',
    body: 'We monitor how often your brand or content appears in relevant AI-generated answers.',
    lead: 'We can examine:',
    points: [
      'Mention frequency',
      'Citation frequency',
      'Referenced pages',
      'Source domains',
      'Query categories',
      'Competitor mentions',
    ],
    note: null,
  },
  {
    title: 'Prompt-Level Visibility',
    icon: FileText,
    speed: 'Prompts',
    tag: 'Query Silo',
    score: 'Multi-Model',
    body: 'We track visibility across a defined prompt set rather than relying on a handful of anecdotal searches.',
    lead: 'This can reveal:',
    points: [
      'Queries where your brand appears',
      'Queries where competitors appear',
      'Topics with weak coverage',
      'Changes over time',
      'Market-specific differences',
    ],
    note: null,
  },
  {
    title: 'Competitor AI Visibility',
    icon: BarChart2,
    speed: 'Benchmark',
    tag: 'Rivals',
    score: 'Gap Matrix',
    body: 'Your AI visibility is easier to evaluate when compared with the businesses competing for the same audience.',
    lead: 'We compare:',
    points: [
      'Brand mentions',
      'Citation frequency',
      'Source coverage',
      'Recommendation visibility',
      'Topic coverage',
      'Market-level differences',
    ],
    note: null,
  },
  {
    title: 'Google Generative Search Performance',
    icon: Search,
    speed: 'Search Console',
    tag: 'Overviews',
    score: 'Generative',
    body: "Where relevant data is available, we review Google's reporting for generative search experiences alongside traditional Search Console performance.",
    lead: 'This can help connect AI-related search visibility with:',
    points: ['Impressions', 'Clicks', 'Queries', 'Landing pages', 'Search trends'],
    note: null,
  },
  {
    title: 'Brand Accuracy & Source Consistency',
    icon: CheckCircle,
    speed: 'Fact-Check',
    tag: 'Entities',
    score: 'Accuracy',
    body: 'Visibility alone is not enough. We also evaluate whether AI systems and external sources describe the business accurately and consistently.',
    lead: 'We look for:',
    points: [
      'Incorrect information',
      'Outdated services',
      'Wrong business details',
      'Conflicting descriptions',
      'Inconsistent expertise or positioning',
    ],
    note: null,
  },
  {
    title: 'Traffic, Leads & Business Outcomes',
    icon: TrendingUp,
    speed: 'Attribution',
    tag: 'ROI',
    score: 'Revenue',
    body: 'AI visibility should eventually connect to business performance where measurable.',
    lead: 'Depending on the tracking setup, we can evaluate:',
    points: [
      'Organic traffic',
      'AI-related referral traffic where identifiable',
      'Form submissions',
      'Calls',
      'Purchases',
      'Demo requests',
      'Qualified leads',
      'Revenue',
    ],
    note: 'Not every AI interaction produces a measurable click, so reporting should distinguish visibility indicators from directly attributable business outcomes.',
  },
]

export default function Measurement() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            How We Measure AI Search Visibility.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            AI visibility should be measured at the query, brand, source, and business level where
            reliable data is available.
          </p>
        </div>

        {/* 6 Measurements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {measurements.map((item, index) => {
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
                      Dimension 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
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
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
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
