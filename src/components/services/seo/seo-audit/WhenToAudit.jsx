'use client'

import React from 'react'
import {
  UserCheck,
  TrendingDown,
  RefreshCw,
  ShoppingBag,
  FileQuestion,
  Rocket,
  Globe,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const triggers = [
  {
    title: 'Before Hiring an SEO Provider',
    icon: UserCheck,
    lead: 'An independent audit can give you a clearer picture of your current SEO condition before signing up for ongoing services.',
    points: [
      'Existing technical problems',
      'Content weaknesses',
      'Backlink issues',
      'Competitive gaps',
      'Missed opportunities',
      'Priority areas for future SEO work',
    ],
    summary: 'This gives you a stronger baseline for evaluating any agency strategy.',
    telemetry: { speed: 'Pre-Hire', tag: 'Baseline', score: 'P01' },
  },
  {
    title: 'After a Traffic or Ranking Drop',
    icon: TrendingDown,
    lead: 'A sudden decline in organic traffic or rankings can have multiple causes. We investigate evidence-based explanations involving:',
    points: [
      'Indexation & crawl anomalies',
      'Recent technical or code changes',
      'Content modifications',
      'Search intent algorithm shifts',
      'Lost backlinks or toxic profiles',
      'Competitor improvements',
      'Unmapped migration redirects',
      'Internal linking & cannibalization',
    ],
    summary: 'Identifies the root cause rather than assuming every ranking drop is a penalty.',
    telemetry: { speed: 'Drop Forensic', tag: 'Urgent', score: 'P00' },
  },
  {
    title: 'Before a Website Redesign or Migration',
    icon: RefreshCw,
    lead: 'Redesigns and migrations can change URLs, templates, internal links, technical settings, and content.',
    points: [
      'Important existing URLs & ranking pages',
      '301 redirect mapping requirements',
      'Canonical tag structures',
      'Metadata & heading preservation',
      'Internal-link dependencies',
      'Indexation risk mitigation',
      'High-value content preservation',
    ],
    summary: 'Gives your development team a clear SEO baseline before major changes go live.',
    telemetry: { speed: 'Pre-Migration', tag: 'Risk Zero', score: 'P01' },
  },
  {
    title: "When Traffic Isn't Turning Into Leads",
    icon: ShoppingBag,
    lead: 'A website can receive organic traffic without generating enough business value. We review whether:',
    points: [
      'The right pages attract the traffic',
      'Search intent matches your commercial offer',
      'Landing pages support conversion flows',
      'Calls to action are clear & accessible',
      'Important conversion events are tracked in GA4',
      'Commercial pages receive organic visibility',
      'Traffic comes from the right target markets',
    ],
    summary: 'Connects search visibility directly with business outcomes, not just impressions.',
    telemetry: { speed: 'CRO Audit', tag: 'Funnel Leak', score: 'P02' },
  },
  {
    title: "When Content Isn't Producing Rankings",
    icon: FileQuestion,
    lead: 'Publishing more content does not automatically create more organic growth. We assess:',
    points: [
      'Keyword targeting & intent mismatch',
      'Content depth & topical coverage',
      'Content quality & originality',
      'Internal linking distribution',
      'Cannibalization & topic overlap',
      'Outdated & thin pages',
      'Competitor content & entity gaps',
    ],
    summary: 'Determines whether content needs consolidation, rewriting, or structural linking.',
    telemetry: { speed: 'Content Gap', tag: 'Pruning', score: 'P02' },
  },
  {
    title: 'Before Launching a New Website',
    icon: Rocket,
    lead: 'A pre-launch SEO audit can identify problems before search engines encounter them. We review:',
    points: [
      'Site architecture & URL hierarchy',
      'Metadata & H1-H6 structure',
      'Indexation controls & robots.txt',
      'XML sitemaps & canonicals',
      'Structured data (Schema.org)',
      'Mobile performance & Core Web Vitals',
      'Analytics & Search Console setup',
    ],
    summary: 'Fixing issues before launch is far cheaper than repairing lost visibility later.',
    telemetry: { speed: 'Pre-Launch', tag: 'Zero Debt', score: 'P01' },
  },
  {
    title: 'When Expanding Into New Markets',
    icon: Globe,
    lead: 'Adding countries or languages introduces another layer of SEO complexity. We audit:',
    points: [
      'Country and language targeting',
      'International site structure (ccTLD vs subfolder)',
      'Hreflang implementation & canonicals',
      'Regional URL routing & localization',
      'Country-level organic competitors',
      'International internal linking',
      'Market-level search visibility',
    ],
    summary: 'Prevents structural duplication before international expansion creates technical debt.',
    telemetry: { speed: 'Global Scale', tag: 'Hreflang', score: 'P01' },
  },
]

export default function WhenToAudit() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            When Should You Get an SEO Audit?
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            An SEO audit is most useful when you need to understand the cause of a problem before investing in more SEO work.
          </p>
        </div>

        {/* 7 Triggers Grid - Modality B */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {triggers.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Scenario 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.lead}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4 space-y-3">
                  <p className="font-mono text-[11px] text-zinc-400 leading-relaxed">
                    <span className="text-purple-600 mr-1.5 font-bold">→</span>{item.summary}
                  </p>

                  {/* Modality B Nuxt Module Telemetry Footer (§21.8 & §22.2) */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                      <span className="inline-flex items-center gap-1" title="Protocol">
                        <Download className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Tag">
                        <Star className="h-3 w-3 text-zinc-400" />
                        <span>{item.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1" title="Priority">
                        <Activity className="h-3 w-3 text-purple-600" />
                        <span>{item.telemetry.score}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
                      <span>&gt;_</span>
                    </div>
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
