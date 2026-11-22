'use client'

import React from 'react'
import {
  Search,
  FileText,
  Activity,
  Layers,
  Compass,
  Globe,
  Cpu,
  TrendingUp,
  Check,
  Download,
  Star,
} from 'lucide-react'

const deliverables = [
  {
    title: 'AI Visibility Baseline',
    icon: Search,
    speed: '1-Week',
    tag: 'Baseline',
    score: 'Audit Ready',
    body: 'A starting report showing where your brand appears, where competitors appear, what sources are cited, and which important queries currently show limited visibility.',
    points: [],
  },
  {
    title: 'Target Prompt & Query Set',
    icon: FileText,
    speed: 'Prompts',
    tag: 'Query Silo',
    score: '8 Vectors',
    body: 'A structured set of relevant prompts and queries covering:',
    points: [
      'Brand',
      'Services',
      'Products',
      'Commercial questions',
      'Comparisons',
      'Recommendations',
      'Informational topics',
      'Competitor-related searches',
    ],
    closing: 'The exact set depends on your business and target market.',
  },
  {
    title: 'Citation & Mention Report',
    icon: Activity,
    speed: 'LLM Radar',
    tag: 'Citations',
    score: 'Attribution',
    body: 'A structured view of:',
    points: [
      'Brand mentions',
      'Citation sources',
      'Competitor mentions',
      'Query-level visibility',
      'Business-information accuracy',
      'Changes over time',
    ],
  },
  {
    title: 'Content & Entity Gap Analysis',
    icon: Layers,
    speed: 'Gaps',
    tag: 'Entity Graph',
    score: 'Topical',
    body: 'We identify gaps involving:',
    points: [
      'Missing answers',
      'Weak topic coverage',
      'Unclear entities',
      'Inconsistent business information',
      'Missing supporting evidence',
      'Content competitors use successfully',
    ],
  },
  {
    title: 'AI-Ready Content Strategy',
    icon: Compass,
    speed: 'Blueprints',
    tag: 'Content',
    score: 'Passages',
    body: 'Recommendations can cover:',
    points: [
      'Direct-answer sections',
      'Definitions',
      'FAQs',
      'Content structure',
      'Topic coverage',
      'Evidence',
      'Internal links',
      'Supporting pages',
      'Page-level improvements',
    ],
  },
  {
    title: 'Brand & Source Authority Plan',
    icon: Globe,
    speed: 'Authority',
    tag: 'Third-Party',
    score: 'Digital PR',
    body: 'We identify credible opportunities to strengthen the information ecosystem around your business through:',
    points: [
      'Expert profiles',
      'Industry references',
      'Publications',
      'Digital PR',
      'Relevant third-party sources',
      'Brand consistency',
    ],
  },
  {
    title: 'Technical Recommendations',
    icon: Cpu,
    speed: 'Tech Audit',
    tag: 'Tech SEO',
    score: 'Index Safe',
    body: 'Depending on the audit scope, we can provide recommendations around:',
    points: [
      'Crawlability',
      'Indexation',
      'Structured data',
      'Internal linking',
      'Page accessibility',
      'Content structure',
      'Performance',
      'Technical SEO foundations',
    ],
  },
  {
    title: 'Ongoing Visibility Tracking',
    icon: TrendingUp,
    speed: 'Monthly',
    tag: 'Tracking',
    score: 'Longitudinal',
    body: 'For ongoing engagements, we can monitor:',
    points: [
      'Prompt coverage',
      'AI mentions',
      'Citations',
      'Competitor visibility',
      'Source changes',
      'Search performance',
      'Relevant traffic and conversion signals',
    ],
  },
]

export default function WhatYouGet() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            What You Get With Framecipher AI Search Optimization.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Our deliverables are designed to turn AI-search research into a practical optimization plan.
          </p>
        </div>

        {/* 8 Deliverables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deliverables.map((item, index) => {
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
                      Deliverable 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>

                  {item.points.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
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
