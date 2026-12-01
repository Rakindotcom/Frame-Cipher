'use client'

import React from 'react'
import { Check, Compass, Search, Wrench, Rocket, Sliders, TrendingUp } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Compass,
    title: 'Audit & Goal Definition',
    phase: 'Days 1–3',
    body: [
      'We begin with your business model, offer, target customer, market, and conversion goals.',
      'For an existing account, we review the current setup before recommending changes. For a new account, we define the measurement framework and campaign direction before launch.',
    ],
  },
  {
    num: '02',
    icon: Search,
    title: 'Research & Campaign Planning',
    phase: 'Week 1',
    body: [
      'We research search intent, keyword themes, competitors, audiences, products or services, geographic markets, and the expected customer journey.',
    ],
  },
  {
    num: '03',
    icon: Wrench,
    title: 'Setup & Tracking Validation',
    phase: 'Week 1–2',
    body: [
      'We build or restructure campaigns, configure targeting, create ad assets, connect relevant conversion tracking, and review the account before launch.',
    ],
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Launch & Initial Optimization',
    phase: 'Week 2',
    body: [
      'After launch, we monitor early traffic, search terms, conversions, spend distribution, ad performance, and tracking behavior.',
    ],
  },
  {
    num: '05',
    icon: Sliders,
    title: 'Testing & Ongoing Optimization',
    phase: 'Weeks 3–4+',
    body: [
      'As performance data develops, we test and refine the areas that influence campaign results.',
    ],
    bullets: [
      'Keywords & search terms',
      'Negative keyword lists',
      'Responsive Search Ads',
      'Landing page alignment',
      'Bids & Target CPA/ROAS',
      'Budget pacing & allocation',
      'Audience signal refinement',
      'Geographic bid modifiers',
      'Product margin segments',
    ],
  },
  {
    num: '06',
    icon: TrendingUp,
    title: 'Reporting & Scaling',
    phase: 'Monthly Cycle',
    body: [
      'Reporting focuses on the metrics that make campaign decisions possible.',
    ],
    bullets: [
      'Net spend & pacing',
      'Conversions & CPQL',
      'Cost per conversion',
      'Conversion value & ROAS',
      'Revenue where measurable',
      'Search-term trend logs',
      'Campaign performance',
      'Market-by-market data',
      'Executive roadmap & next actions',
    ],
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Manage Google Ads.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Campaigns are built, launched, tracked, tested, and scaled through a structured process so decisions are driven by evidence rather than assumptions.
          </p>
        </div>

        {/* Modality B Matrix (6-Step Structured Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      Stage {step.num} · {step.phase}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>

                  <div className="space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {step.bullets && (
                    <div className="pt-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block mb-2.5">
                        Key Levers Tested
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm font-normal text-zinc-300">
                        {step.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
