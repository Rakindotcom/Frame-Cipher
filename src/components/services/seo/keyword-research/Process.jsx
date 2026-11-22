'use client'

import React from 'react'
import {
  Compass,
  Database,
  BarChart2,
  CheckCircle,
  Crosshair,
  Layers,
  FileCheck2,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Compass,
    speed: 'Days 1–2',
    tag: 'Discovery',
    score: 'Goal Alignment',
    title: 'Business & Goal Discovery',
    description:
      'Before opening tools, we deeply align with your product lines, target buyers, commercial margins, primary markets, and existing technical site structure.',
    points: [
      'Core products, services & high-margin offerings',
      'Target customer personas & buyer profiles',
      'Geographic market focus & conversion targets',
      'Current organic rankings & domain authority baseline',
    ],
    note: 'Ensures that every keyword recommendation directly supports real-world commercial pipeline targets.',
  },
  {
    step: '02',
    icon: Database,
    speed: 'Days 3–4',
    tag: 'Harvest',
    score: 'Multi-Source',
    title: 'Seed Expansion & Multi-Source Data Collection',
    description:
      'We construct a comprehensive seed repository and expand it using multiple enterprise search platforms, search logs, and live SERP data.',
    points: [
      'Multi-engine search query databases (Ahrefs, Semrush)',
      'Google Search Console historical impression query logs',
      'Google Autocomplete, Related Searches & People Also Ask',
      'Direct competitor seed harvest & customer vernacular analysis',
    ],
    note: 'Builds an exhaustive, un-siloed candidate keyword pool before applying rigorous strategic filters.',
  },
  {
    step: '03',
    icon: BarChart2,
    speed: 'Days 5–6',
    tag: 'SERP Analysis',
    score: 'Live Reality',
    title: 'SERP, Volume & Competition Analysis',
    description:
      'Each promising keyword is evaluated within its live search environment to distinguish theoretical search demand from realistic ranking opportunity.',
    points: [
      'Monthly search demand & historical volatility',
      'Domain and URL-level ranking strength of incumbents',
      'Dominant content types (e.g. ecommerce PLP vs. in-depth guide)',
      'SERP feature real estate (AI Overviews, Snippets, Local Packs)',
    ],
    note: 'Eliminates unwinnable head terms early, preserving bandwidth for high-probability commercial targets.',
  },
  {
    step: '04',
    icon: CheckCircle,
    speed: 'Days 7–8',
    tag: 'Scoring',
    score: 'RICE Prioritized',
    title: 'Intent & Opportunity Scoring',
    description:
      'We classify terms by explicit search intent and score opportunities by their revenue potential and realistic ranking feasibility.',
    points: [
      'Explicit intent tagging (Informational, Commercial, Transactional)',
      'Conversion likelihood & buyer readiness score',
      'Technical content requirements vs. internal writer capacity',
      'Empirical RICE prioritization score (Reach, Impact, Confidence, Effort)',
    ],
    note: 'Creates an actionable, prioritized execution hierarchy rather than an unmanageable list sorted by volume.',
  },
  {
    step: '05',
    icon: Crosshair,
    speed: 'Days 9–10',
    tag: 'Gap Analysis',
    score: 'Competitor Voids',
    title: 'Competitor & Gap Analysis',
    description:
      'We cross-reference your candidate pool against active industry rivals to identify high-value search demand your site currently ignores.',
    points: [
      'Core commercial keywords driving competitor organic revenue',
      'Critical topic voids and underserved customer queries',
      'Shared ranking battlegrounds and competitor weaknesses',
      'Long-tail, low-competition gap opportunities',
    ],
    note: 'Recommendations are strictly filtered through your domain authority and business model to ensure achievable wins.',
  },
  {
    step: '06',
    icon: Layers,
    speed: 'Days 11–12',
    tag: 'Silo Map',
    score: '1-to-1 Map',
    title: 'Clustering & Architectural Page Mapping',
    description:
      'Related queries are grouped into topical silos and mapped to designated home URLs to create an unambiguous site hierarchy.',
    points: [
      '1 Intent → 1 URL mapping rule enforcement',
      'Service, Product, Category, and Guide URL assignment',
      'Detection and elimination of internal keyword cannibalization',
      'Internal linking hierarchy and topic cluster architecture',
    ],
    note: 'Prevents multiple URLs from competing for identical queries, establishing clear ranking signals for Google.',
  },
  {
    step: '07',
    icon: FileCheck2,
    speed: 'Days 13–14',
    tag: 'Delivery',
    score: 'Walkthrough',
    title: 'Final Quality Review & Delivery Walkthrough',
    description:
      'Before handoff, our senior SEO strategists manually verify the entire dataset for intent accuracy, deduplication, and immediate actionable clarity.',
    points: [
      'Manual verification of intent and page type assignments',
      'Priority roadmap sequencing for immediate execution',
      'Complete Master Dataset, URL Map & Topic Cluster Sheets',
      'Live executive walkthrough to guide content and engineering teams',
    ],
    note: 'Your team receives a structured, defensible organic blueprint ready for direct content production and developer execution.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            How We Conduct Keyword Research.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Our 7-step process moves methodically from commercial business understanding to search discovery, competitive gap analysis, semantic clustering, and architectural page mapping.
          </p>
        </div>

        {/* 7-Step Process Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((item, idx) => {
            const Icon = item.icon
            const isLast = idx === steps.length - 1
            return (
              <div
                key={item.step}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Phase {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5 text-xs text-zinc-300">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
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
