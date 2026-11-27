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
      'We start by understanding the business model, offer, target customer, market, existing data, and desired conversion outcome.',
      'For an existing account, we review historical performance, ad fatigue curves, and the current campaign setup before recommending major changes.',
    ],
  },
  {
    num: '02',
    icon: Search,
    title: 'Offer, Audience & Creative Research',
    phase: 'Week 1',
    body: [
      'We study what the customer needs, what objections prevent action, which messages resonate, and which creative formats fit the buying journey.',
      'We also identify first-party signals, customer lists, and audience inputs available to teach Meta’s delivery system.',
    ],
  },
  {
    num: '03',
    icon: Wrench,
    title: 'Tracking & Campaign Setup',
    phase: 'Week 1–2',
    body: [
      'We configure campaign objectives, conversion events, audiences, creative assets, placements, budgets, and measurement before launch.',
      'This includes Meta Pixel and server-side Conversions API (CAPI) validation with event deduplication.',
    ],
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Launch & Initial Learning',
    phase: 'Week 2',
    body: [
      'After launch, we monitor delivery, conversion signals, spend distribution, creative performance, and early user engagement.',
      'We avoid making constant emotional changes before the account gathers enough statistical data to support an informed decision.',
    ],
  },
  {
    num: '05',
    icon: Sliders,
    title: 'Testing & Creative Refresh',
    phase: 'Weeks 3–4+',
    body: [
      'We systematically test meaningful variations to learn which combination creates the strongest business outcome.',
    ],
    bullets: [
      '3-second video hooks',
      'Value propositions & offers',
      'Direct-response ad copy',
      'Visual styles (UGC vs Clean)',
      'Formats (Reels, Feed, Carousels)',
      'Calls to action (CTAs)',
      'Advantage+ audience signals',
      'Post-click landing pages',
    ],
  },
  {
    num: '06',
    icon: TrendingUp,
    title: 'Reporting & Scaling',
    phase: 'Ongoing Growth Cycle',
    body: [
      'Once campaigns display clear performance signals, we identify opportunities to scale spend profitably.',
    ],
    bullets: [
      'Vertical budget increases (+15-20%)',
      'Horizontal creative angle expansion',
      'New format exploration (Reels/Stories)',
      'Cross-border market launches',
      'Post-click conversion rate optimization',
      'Account consolidation for liquidity',
      'Advanced first-party attribution',
    ],
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            How We Manage Meta Ads.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A structured, scientific methodology that replaces random boosting with mathematical creative testing, server-side attribution, and sustainable scaling.
          </p>
        </div>

        {/* Modality B Matrix (6 Structured Phase Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#151518]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      STAGE {step.num} · {step.phase}
                    </span>
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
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
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block mb-2 font-semibold">
                        Key Levers Tested:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono text-zinc-300">
                        {step.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-1.5">
                            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span className="leading-snug">{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Telemetry Token Anti-Breakdown Guardrail */}
                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 overflow-hidden">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Check className="h-3.5 w-3.5 text-purple-600" /> Empirical
                    </span>
                    <span className="text-zinc-600">/</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      {step.phase}
                    </span>
                  </div>
                  <div className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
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