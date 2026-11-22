'use client'

import React from 'react'
import { Clock, Zap, ShieldAlert } from 'lucide-react'

const supportTiers = [
  {
    icon: Clock,
    tier: 'Standard Requests',
    description: "Routine content updates, small changes, maintenance tasks, and non-critical issues are handled according to the plan's normal support process.",
  },
  {
    icon: Zap,
    tier: 'Priority Issues',
    description: 'Problems affecting important website functionality, forms, integrations, or customer experiences receive higher priority where the selected plan provides it.',
  },
  {
    icon: ShieldAlert,
    tier: 'Critical Incidents',
    description: 'Major downtime, critical checkout failures, serious security incidents, or other business-critical problems are handled through the emergency response process available under the applicable plan.',
  },
]

export default function SupportPriority() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            SLA Structure
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Support Priority &amp; Response Times.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Not every website has the same urgency. A portfolio website can tolerate a different response window than an ecommerce store that processes orders every day. We therefore define support priority according to the maintenance plan and the business importance of the website.
          </p>
        </div>

        {/* 3 Support Tiers Grid - Modality B Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {supportTiers.map((tier, idx) => {
            const Icon = tier.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {tier.tier}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {tier.description}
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
