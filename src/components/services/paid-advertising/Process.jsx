'use client'

import React from 'react'
import {
  Check,
  Search,
  Target,
  Layers,
  Settings,
  Activity,
  TrendingUp,
  Download,
  Star,
} from 'lucide-react'

const processSteps = [
  {
    step: '01',
    icon: Search,
    timeline: 'Sprint 01',
    title: 'Account & Business Audit',
    description: 'We review your current advertising setup, business model, target market, offer, existing results, tracking, landing pages, and available first-party data.',
    bullets: [
      'For existing accounts: identify wasted spend, structural issues, missed opportunities, and tracking gaps.',
      'For new campaigns: establish the commercial foundation before launch.',
    ],
    telemetry: { speed: 'Audit Sprint', tag: 'Discovery', score: 'P01' },
  },
  {
    icon: Target,
    step: '02',
    timeline: 'Sprint 02',
    title: 'Audience, Offer & Funnel Research',
    description: 'We identify who the campaign needs to reach, what action we want them to take, what message is most relevant, and where the biggest friction may exist in the funnel.',
    bullets: [
      'Customer persona & intent mapping',
      'Commercial offer friction analysis',
      'Competitor positioning review',
      'Post-click conversion path audit',
    ],
    telemetry: { speed: 'Persona Map', tag: 'Intent', score: 'P01' },
  },
  {
    icon: Layers,
    step: '03',
    timeline: 'Sprint 03',
    title: 'Platform & Media Strategy',
    description: 'We select the appropriate channels and define how each should contribute to the broader acquisition strategy, designed around your business rather than a fixed package.',
    bullets: [
      'Platform selection & campaign objectives',
      'Budget allocation & audience strategy',
      'Funnel stages & geographic markets',
      'Testing priorities & conversion goals',
    ],
    telemetry: { speed: 'Channel Plan', tag: 'Budgets', score: 'P01' },
  },
  {
    icon: Settings,
    step: '04',
    timeline: 'Sprint 04',
    title: 'Tracking, Creative & Campaign Setup',
    description: 'We build the technical and campaign foundations required for launch. Before launch, the agreed campaign plan and budget are reviewed with you.',
    bullets: [
      'Campaign structure & conversion actions',
      'Analytics configuration & audience setup',
      'Ad creative & copy alignment',
      'Landing-page alignment & product feeds',
    ],
    telemetry: { speed: 'Pixel + CAPI', tag: 'Build', score: 'P01' },
  },
  {
    icon: Activity,
    step: '05',
    timeline: 'Sprint 05',
    title: 'Launch, Testing & Optimization',
    description: 'Once campaigns are live, we monitor early data and begin structured testing. Changes are based on evidence rather than constant activity for the sake of activity.',
    bullets: [
      'Budget adjustments & audience refinement',
      'Creative changes & search-term analysis',
      'Bid strategy adjustments & restructuring',
      'Landing-page improvements & exclusions',
    ],
    telemetry: { speed: 'Daily Review', tag: 'Bid Tune', score: 'P02' },
  },
  {
    icon: TrendingUp,
    step: '06',
    timeline: 'Sprint 06+',
    title: 'Reporting & Scaling',
    description: 'Once enough reliable data exists, we identify what deserves more budget, what needs improvement, and what should be reduced. Scaling comes after verified evidence.',
    bullets: [
      'Executive performance dashboards',
      'Downstream pipeline attribution',
      'ROAS & Target CPA scaling',
      'Quarterly growth roadmap planning',
    ],
    telemetry: { speed: 'Scaling SLA', tag: 'ROAS', score: 'P01' },
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-[#09090B] py-20 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Our Paid Advertising Process.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Our process is designed to establish the business objective first, then build the campaign system around it.
          </p>
        </div>

        {/* Modality B Grid Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.step}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Step {step.step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>

                  {step.bullets && (
                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                      {step.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="leading-snug">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400" />
                      <span>{step.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400" />
                      <span>{step.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600" />
                      <span>{step.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
