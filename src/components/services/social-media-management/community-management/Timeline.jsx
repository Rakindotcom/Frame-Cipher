'use client'

import React from 'react'
import { ClipboardCheck, Settings2, Clock } from 'lucide-react'

const stages = [
  {
    title: 'Initial Setup',
    icon: ClipboardCheck,
    timeframe: 'Few Business Days',
    desc: 'A community audit and initial response framework can typically be prepared within a few business days, depending on the number of platforms and complexity.',
  },
  {
    title: 'Workflow Setup',
    icon: Settings2,
    timeframe: 'First Week',
    desc: 'Brand voice guidance, escalation rules, moderation requirements, access, and reporting structure are typically established within the first week.',
  },
  {
    title: 'Ongoing Management',
    icon: Clock,
    timeframe: 'Ongoing Coverage',
    desc: 'After setup, monitoring and response continue according to your agreed plan and coverage window.',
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
            Timeline &amp; Response Coverage
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Community management is an ongoing service rather than a one-time project.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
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
