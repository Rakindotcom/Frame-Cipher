'use client'

import React from 'react'
import { Target, Filter, Database, TrendingUp, Check } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Buyer Intent Over Raw Clicks',
    desc: 'Targeting commercial search terms and professional attributes where prospects have real buying budgets and immediate problems to solve.',
  },
  {
    icon: Filter,
    title: 'Friction-Calibrated Qualification',
    desc: 'Balancing form fields and qualification questions to screen out casual tire-kickers while maintaining healthy submission volume.',
  },
  {
    icon: Database,
    title: 'Instant CRM Routing & Follow-Up',
    desc: 'Connecting ad leads directly into your sales CRM within seconds so sales reps can call while intent is burning hot.',
  },
  {
    icon: TrendingUp,
    title: 'Downstream Revenue Optimization',
    desc: 'Feeding offline closed-won customer data back into ad platforms (Enhanced Conversions) to bid toward high-ticket opportunities.',
  },
]

const factors = [
  'Buyer intent',
  'Audience quality',
  'Offer strength',
  'Lead destination',
  'Qualification logic',
  'CRM routing speed',
  'Follow-up process',
  'Lead-to-opportunity rate',
  'Closed revenue',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Strategic Thesis & Context (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Lead Generation Built Around Sales Outcomes, Not Form Counts.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                A lead is not the final result of a campaign. A useful lead must reach the right decision-maker, receive rapid follow-up, enter a structured sales process, and have a genuine commercial likelihood of closing.
              </p>
              <p className="text-sm sm:text-base text-zinc-400">
                The goal is not to generate the cheapest possible form fills that waste your sales team&apos;s time. The goal is to generate high-intent sales opportunities that turn into closed contracts.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 mb-4">
                Core Acquisition &amp; Pipeline Factors We Align:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {factors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: 4 Architecture Alignment Vectors (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-medium text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
