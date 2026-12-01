'use client'

import React from 'react'
import { Clock, ShieldCheck, Repeat, Filter, Check } from 'lucide-react'

const pillars = [
  {
    icon: Filter,
    title: 'Funnel-Stage Segmentation',
    desc: 'Separating 4-second bounces from engaged product researchers, cart abandoners, and qualified high-intent leads.',
  },
  {
    icon: Clock,
    title: 'Dynamic Recency Windows',
    desc: 'Calibrating message urgency across 1-day, 7-day, 30-day, and 90-day intervals based on your actual buying cycle.',
  },
  {
    icon: ShieldCheck,
    title: 'Active Suppression Logic',
    desc: 'Immediately removing purchasers and converted leads so ad dollars are never squandered on closed conversions.',
  },
  {
    icon: Repeat,
    title: 'Sequential Storytelling',
    desc: 'Guiding undecided prospects from product education and objection handling through to social proof and closing offers.',
  },
]

const factors = [
  'Audience behavior',
  'Funnel stage',
  'Recency windows',
  'Product or service interest',
  'Previous conversions',
  'Customer status',
  'Creative exposure',
  'Purchase cycle',
  'Available first-party data',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Strategic Thesis & Context (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Remarketing Built Around Buyer Intent, Not Repeated Impressions.
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              <p>
                Remarketing works best when previous interactions are used to make the next message more relevant. A homepage visitor, product viewer, cart abandoner, past customer, and qualified lead should not automatically receive the same campaign.
              </p>
              <p className="text-sm sm:text-base text-zinc-400">
                The goal is simple: re-engage people who already showed genuine commercial interest without burning media budget on audiences that have already converted or bounced immediately.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 mb-4">
                Core Behavioral Variables We Model:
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
