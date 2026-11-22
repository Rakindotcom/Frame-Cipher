'use client'

import React from 'react'
import {
  Rocket,
  Compass,
  AlertTriangle,
  Target,
  Globe2,
  PackagePlus,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const scenarios = [
  {
    number: '01',
    icon: Rocket,
    speed: 'Days 1–7',
    tag: 'Launch',
    score: 'Taxonomy',
    title: 'Launching a New Website',
    description:
      'A new website has no established keyword strategy or ranking history to guide content planning. We research the market, competitors, search intent, and topic opportunities before pages are created.',
    pointsHead: 'This helps establish:',
    points: [
      'Priority keywords & core business terms',
      'Core service and product opportunities',
      'Supporting informational content silos',
      'Appropriate page types & initial content hierarchy',
    ],
    note: 'Starting with a structured keyword strategy reduces the risk of building pages around terms that are too competitive, too broad, or misaligned with customer intent.',
  },
  {
    number: '02',
    icon: Compass,
    speed: 'Days 5–10',
    tag: 'Content',
    score: 'Pillars',
    title: 'Planning a New Content Strategy',
    description:
      'Publishing more content does not guarantee organic visibility. Keyword research identifies the topics worth covering, the questions users actually ask, and the relationship between core pages and supporting articles.',
    pointsHead: 'We identify:',
    points: [
      'Pillar topics & supporting content clusters',
      'High-intent long-tail & question queries',
      'Commercial vs. informational opportunities',
      'Critical competitor & content gaps',
    ],
    note: 'This gives your editorial team an empirical roadmap instead of an unstructured, guesswork list of article ideas.',
  },
  {
    number: '03',
    icon: AlertTriangle,
    speed: 'Days 3–7',
    tag: 'Diagnostic',
    score: 'Cannibalize',
    title: "Existing Pages Aren't Ranking",
    description:
      'When important commercial pages fail to rank, the problem may not be the writing alone. The target keyword may be overly competitive, targeting the wrong intent, or suffering from internal cannibalization.',
    pointsHead: 'We assess:',
    points: [
      'Current keyword targets & ranking positions',
      'Search intent & competing URLs',
      'Keyword cannibalization & duplicate targeting',
      'SERP composition & competitor page quality',
    ],
    note: 'The goal is to determine whether the page needs optimization, repositioning, consolidation, or a completely restructured keyword strategy.',
  },
  {
    number: '04',
    icon: Target,
    speed: 'Days 4–8',
    tag: 'Intent',
    score: 'Revenue',
    title: "Traffic Isn't Reaching the Right Customers",
    description:
      'Traffic volume only matters when it originates from qualified, commercial searches. We evaluate whether your keywords align with what your business actually monetizes.',
    pointsHead: 'We evaluate alignment with:',
    points: [
      'Products & actual service offerings',
      'Customer buying stage & commercial intent',
      'Geographic market & customer needs',
      'Bottom-line conversion goals',
    ],
    note: 'A lower-volume keyword with strong commercial relevance can generate vastly more revenue than a high-volume head term with zero buying intent.',
  },
  {
    number: '05',
    icon: Globe2,
    speed: 'Days 7–14',
    tag: 'Global',
    score: 'Localized',
    title: 'Expanding Into New Markets',
    description:
      'Search behavior changes significantly across countries, even when the language is similar. We uncover localized terminology, regional competitors, and distinct commercial intent before entering new markets.',
    pointsHead: 'We research:',
    points: [
      'Country-specific terminology & local query nuances',
      'Regional keyword variations & search demand',
      'Market-specific competitors & SERP landscape',
      'Content localization & regional language intent',
    ],
    note: 'This ensures businesses entering new territories build keyword strategies around how customers in those markets actually search—never direct machine translation.',
  },
  {
    number: '06',
    icon: PackagePlus,
    speed: 'Days 5–10',
    tag: 'Expansion',
    score: 'SILO Mapped',
    title: 'Entering a New Product or Service Category',
    description:
      'Launching a new offering creates an immediate search opportunity, but existing site architecture may lack the semantic structure to support it.',
    pointsHead: 'We research the category across:',
    points: [
      'Core product/service terms & problem-based queries',
      'Feature-based searches & comparison terms',
      'Commercial modifiers & informational topics',
      'Supporting questions & competitor coverage',
    ],
    note: 'This determines which high-intent landing pages must be built first and how supporting topic clusters should be sequenced.',
  },
]

export default function WhenNeed() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            When Does Your Business Need Keyword Research?
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-400">
            Keyword research is crucial whenever you need to make informed, defensible decisions about what your website and content team should target next.
          </p>
        </div>

        {/* 6 Scenario Cards Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Scenario {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  {item.pointsHead && (
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-zinc-400 border-t border-white/[0.06] pt-4">
                      {item.pointsHead}
                    </p>
                  )}

                  <ul className="mt-2.5 space-y-2.5 text-xs text-zinc-300">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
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
