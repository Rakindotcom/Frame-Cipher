'use client'

import React from 'react'
import { Settings2, Calendar, TrendingUp, FileSearch } from 'lucide-react'

const stages = [
  {
    title: 'Initial Setup',
    icon: Settings2,
    timeframe: 'Onboarding',
    desc: 'Goal definition, KPI selection, access requirements, and reporting structure are typically established during the initial setup period.',
  },
  {
    title: 'Monthly Reporting',
    icon: Calendar,
    timeframe: 'Monthly Cycle',
    desc: "The standard reporting cycle covers the agreed previous month's performance and is delivered according to the agreed monthly schedule.",
  },
  {
    title: 'Quarterly Analysis',
    icon: TrendingUp,
    timeframe: 'Quarterly Review',
    desc: 'For businesses with sufficient historical data, quarterly reviews can provide a broader view of trends and strategic changes.',
  },
  {
    title: 'One-Time Analysis',
    icon: FileSearch,
    timeframe: 'Standalone Audit',
    desc: 'Businesses that do not need ongoing reporting can also request a standalone social media performance analysis where available.',
  },
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Reporting Timeline &amp; Delivery
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, idx) => {
            const Icon = stage.icon
            return (
              <article
                key={stage.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1} &middot; {stage.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {stage.desc}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
