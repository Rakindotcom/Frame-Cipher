'use client'

import React from 'react'
import {
  Search,
  FileText,
  Layers,
  Compass,
  Globe,
  Activity,
  Check,
  Download,
  Star,
} from 'lucide-react'

const steps = [
  {
    title: 'Business & AI Search Discovery',
    icon: Search,
    speed: 'Days 1–3',
    tag: 'Discovery',
    score: 'Aligned',
    body: 'We start by understanding your business, products, priority markets, competitors, and commercial search goals.',
    points: [
      'Your business & offerings',
      'Target customer personas',
      'Priority geographic markets',
      'Important direct competitors',
      'Existing search performance',
      'AI-search objectives',
    ],
    closing:
      'This provides the context for determining which AI-search opportunities actually matter.',
  },
  {
    title: 'Prompt & Visibility Assessment',
    icon: FileText,
    speed: 'Days 4–7',
    tag: 'Prompt Matrix',
    score: 'Baseline',
    body: 'We build a relevant prompt and query set around your business to evaluate baseline LLM visibility.',
    lead: 'We assess:',
    points: [
      'Whether your brand appears',
      'Which competitors appear',
      'Which sources are cited',
      'How your business is described',
      'Where queries produce no visibility',
      'High-opportunity topical gaps',
    ],
    closing: 'This creates a baseline before implementation begins.',
  },
  {
    title: 'Content, Entity & Source Analysis',
    icon: Layers,
    speed: 'Days 8–11',
    tag: 'Graph Audit',
    score: 'Knowledge',
    body: 'Next, we review the structured and unstructured information available about your brand.',
    lead: 'This can include:',
    points: [
      'Website content & schema',
      'Author & expert credentials',
      'Product and service pages',
      'External industry profiles',
      'Third-party publications',
      'Competitor citation sources',
    ],
    closing:
      'We then identify the gaps that could affect how clearly your brand and expertise are understood.',
  },
  {
    title: 'AEO & Content Implementation',
    icon: Compass,
    speed: 'Days 12–16',
    tag: 'AEO Build',
    score: 'Passages',
    body: 'We improve priority content based on actual query and SERP requirements.',
    lead: 'This can include:',
    points: [
      'Direct-answer summaries',
      'Definitions & entity links',
      'FAQ sections & structured schema',
      'Clear, hierarchical headings',
      'Empirical supporting evidence',
      'Content restructuring',
    ],
    closing:
      'The goal is to improve clarity and usefulness without forcing unnatural AI-focused writing.',
  },
  {
    title: 'GEO & Authority Development',
    icon: Globe,
    speed: 'Days 17–22',
    tag: 'GEO Authority',
    score: 'Citations',
    body: 'We strengthen broader topical and entity signals through authority building.',
    points: [
      'Comprehensive topic coverage',
      'Supporting semantic content',
      'Entity relationship mapping',
      'Author and expert signals',
      'Third-party citation outreach',
      'Brand consistency & digital PR',
    ],
    closing:
      'This helps build a stronger information footprint around the business.',
  },
  {
    title: 'Measurement & Iteration',
    icon: Activity,
    speed: 'Day 23+',
    tag: 'Monitoring',
    score: 'Active SLA',
    body: 'AI search is evolving, so the strategy needs to evolve with it.',
    points: [
      'Continuous prompt testing',
      'Citation & mention monitoring',
      'Competitor share-of-voice checks',
      'Generative overview traffic tracking',
    ],
    closing:
      'We repeat relevant prompt testing, monitor citations and mentions, compare competitors, and refine the strategy.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            How We Deliver AI Search Optimization.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Our process combines business context, prompt research, SEO fundamentals, content
            analysis, entity work, source evaluation, and ongoing measurement.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, index) => {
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
                      Phase 0{index + 1}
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

                  {item.points.length > 0 && (
                    <ul className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs sm:text-sm text-zinc-300">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Modality B Roadmap SLA Telemetry Footer */}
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
