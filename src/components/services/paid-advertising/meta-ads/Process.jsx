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
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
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
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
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
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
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