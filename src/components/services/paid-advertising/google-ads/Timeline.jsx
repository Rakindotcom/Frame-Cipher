'use client'

import React from 'react'
import { Search, Layers, Rocket, TrendingUp } from 'lucide-react'

const timelineStages = [
  {
    step: '01',
    icon: Search,
    period: 'Days 1–3',
    title: 'Audit & Diagnostic Review',
    body: 'Business model, existing account history, conversion infrastructure, high-intent keyword mapping, competitor search landscape, and landing-page CRO review.',
    deliverable: 'Account Audit Report & Baseline Architecture Plan',
  },
  {
    step: '02',
    icon: Layers,
    period: 'Week 1',
    title: 'Structure & Asset Engineering',
    body: 'Campaign structure design, GTM/GA4 conversion tracking configuration, negative keyword list compilation, Responsive Search Ads copywriting, and ad assets development.',
    deliverable: 'Pre-Launch QA & Tracking Verification',
  },
  {
    step: '03',
    icon: Rocket,
    period: 'Week 2',
    title: 'Campaign Launch & Validation',
    body: 'Staged campaign launch, initial live search-term review, click fraud/waste monitoring, impression share tracking, and conversion signal validation.',
    deliverable: 'Live Auction Telemetry & Early Query Pruning',
  },
  {
    step: '04',
    icon: TrendingUp,
    period: 'Weeks 3–4 & Beyond',
    title: 'Data-Driven Scaling & Testing',
    body: 'Ongoing bid adjustments, Target CPA/ROAS tuning, search-term optimization, negative keyword expansion, ad copy split-testing, and landing-page alignment.',
    deliverable: 'Bi-Weekly/Monthly Executive ROI Reporting',
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Google Ads Management Timeline.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The timeline depends on whether we are launching a new account, restructuring an existing one, or managing a complex ecommerce or international campaign. Automated campaign systems (Smart Bidding, Target CPA/ROAS) typically require 14 to 30 days and 30–50 conversion events to gather sufficient statistical confidence, so we avoid erratic daily budget shifts that reset machine learning.
          </p>
        </div>

        {/* 4 Chronological Phase Cards Grid (Terminates cleanly — zero bottom note box) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {timelineStages.map((stage) => {
            const Icon = stage.icon
            return (
              <div
                key={stage.step}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      Stage {stage.step} · {stage.period}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-medium text-white">
                    {stage.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                    {stage.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
