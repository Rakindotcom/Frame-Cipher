'use client'

import React from 'react'
import { Search, Layers, Rocket, TrendingUp, Check } from 'lucide-react'

const phaseIcons = [Search, Layers, Rocket, TrendingUp]

const phases = [
  {
    phase: '01',
    duration: 'Week 01',
    title: 'Audit & Planning',
    desc: 'Comprehensive review of your Pinterest account, business manager readiness, target market feasibility, competitor Pins, audience behavior, and conversion tracking.',
    deliverables: [
      'Account eligibility & billing review',
      'Pinterest Trends & keyword intent mapping',
      'Merchant catalog feed diagnosis',
      'Targeting & audience tier blueprint',
    ],
  },
  {
    phase: '02',
    duration: 'Week 02',
    title: 'Setup & Production',
    desc: 'Building campaign architecture, configuring the Pinterest Tag and Conversions API, structuring Product Groups, and producing high-converting native Pin assets.',
    deliverables: [
      'Tag & CAPI setup with event deduplication',
      'Catalog & Product Groups segmentation',
      'Initial batch of 8–12 native Pin creatives',
      'Destination page message-match audit',
    ],
  },
  {
    phase: '03',
    duration: 'Weeks 03 – 04',
    title: 'Launch & Learning',
    desc: 'Campaign go-live with controlled bids. Respecting the official 10-day learning buffer to allow Pinterest’s auction algorithms to stabilize and gather baseline signals.',
    deliverables: [
      'Paced spend rollout & impression checks',
      'Event tracking & match rate verification',
      'Early save & click-through evaluation',
      'Initial learning phase protection',
    ],
  },
  {
    phase: '04',
    duration: 'Month 02 Onward',
    title: 'Optimization & Scaling',
    desc: 'Scaling top-performing Product Groups and keywords, pruning low-return queries, cycling in fresh seasonal Pin variations, and maximizing ROAS.',
    deliverables: [
      'Budget reallocation to top-performing Pins',
      'Performance+ automated bidding evaluation',
      'Seasonal campaign calendar activation',
      'Weekly data-driven reporting & strategy sync',
    ],
  },
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Timeline &amp; Engagement.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            From technical readiness and catalog preparation to disciplined algorithmic learning and long-term ROAS scaling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {phases.map((p, idx) => {
            const Icon = phaseIcons[idx % phaseIcons.length]
            return (
              <div
                key={p.phase}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      Phase {p.phase} · {p.duration}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <ul className="mt-6 border-t border-white/[0.06] pt-4 space-y-2.5">
                  {p.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
