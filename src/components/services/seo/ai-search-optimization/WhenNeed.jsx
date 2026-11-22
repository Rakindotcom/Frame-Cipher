'use client'

import React from 'react'
import { Check, Bot, AlertCircle, Users, FileText, Network, Sparkles, Download, Star, Activity } from 'lucide-react'

const scenarioIcons = [Bot, AlertCircle, Users, FileText, Network, Sparkles]

const scenarios = [
  {
    title: 'Your Brand Rarely Appears in Relevant AI Answers',
    speed: 'Query Triage',
    tag: 'Answer Gap',
    score: 'Opportunity',
    body: 'Your website may rank for important Google searches while your brand is rarely mentioned when users ask AI systems for recommendations, explanations, or comparisons.',
    points: [
      'We can identify the queries where your business should be relevant and assess whether your content and brand signals provide enough support for visibility.',
    ],
    note: null,
  },
  {
    title: 'AI Tools Describe Your Business Inaccurately',
    speed: 'Alignment',
    tag: 'Discrepancy',
    score: 'Accuracy',
    body: 'AI systems may sometimes surface incomplete, outdated, or inconsistent information about a company.',
    lead: 'We review how your:',
    points: [
      'Brand name',
      'Services',
      'Products',
      'Locations',
      'Expertise',
      'Leadership',
      'Industry associations',
      'Public information',
    ],
    note: 'are represented across relevant sources. The objective is to identify inconsistencies that could make your brand harder to understand or accurately describe.',
  },
  {
    title: 'Competitors Appear in AI Recommendations Instead of You',
    speed: 'Rival Matrix',
    tag: 'GEO Matrix',
    score: 'Competitive',
    body: 'AI-generated answers may mention competitors even when your business offers a similar product or service.',
    lead: 'We analyze relevant prompts and compare:',
    points: [
      'Brand mentions',
      'Recommended businesses',
      'Frequently cited sources',
      'Content coverage',
      'Entity signals',
      'Competitive positioning',
    ],
    note: 'This helps identify where your competitors have stronger visibility or supporting evidence.',
  },
  {
    title: 'Your Content Ranks but Rarely Gets Referenced',
    speed: 'Recast',
    tag: 'Synthesis',
    score: 'Citations',
    body: 'Strong organic rankings do not automatically mean your content will appear in every AI-generated response.',
    lead: 'We review whether important content provides:',
    points: [
      'Clear answers',
      'Strong evidence',
      'Useful definitions',
      'Well-structured information',
      'Complete topic coverage',
      'Relevant entities',
      'Clear source attribution',
    ],
    note: 'The aim is to make valuable information easier to understand and reference while preserving a strong experience for traditional search users.',
  },
  {
    title: 'Your Brand Has Weak or Inconsistent Entity Signals',
    speed: 'Graph Audit',
    tag: 'Knowledge Graph',
    score: 'Schema Mapped',
    body: 'AI systems need to connect information about your organization across multiple sources.',
    lead: 'We review whether your brand, people, services, locations, and expertise are represented consistently across your website and relevant third-party sources. This can reveal gaps in:',
    points: [
      'Organization information',
      'Author identity',
      'Service descriptions',
      'Business details',
      'Brand references',
      'External profiles',
      'Structured data',
    ],
    note: null,
  },
  {
    title: "You're Expanding Into AI-Driven Search",
    speed: 'Future-Proof',
    tag: 'Answer Strategy',
    score: 'Scalable Baseline',
    body: 'AI search is becoming another discovery layer alongside traditional search, social platforms, marketplaces, and direct traffic.',
    lead: 'Businesses planning for this shift can benefit from establishing:',
    points: [
      'Clear entity information',
      'Strong topical coverage',
      'Useful answer-focused content',
      'Credible external references',
      'Consistent brand information',
      'A repeatable AI visibility measurement process',
    ],
    note: 'The earlier these foundations are built, the easier it is to evaluate what is working as AI search continues to evolve.',
  },
]

export default function WhenNeed() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            When Does Your Business Need AI Search Optimization?
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            AI search optimization becomes especially useful when traditional rankings no longer
            tell the complete story of how your brand is discovered.
          </p>
        </div>

        {/* 6 Scenarios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scenarios.map((item, index) => {
            const Icon = scenarioIcons[index] || Bot
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Scenario 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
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
