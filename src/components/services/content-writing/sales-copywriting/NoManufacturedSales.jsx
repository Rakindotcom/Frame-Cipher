'use client'

import React from 'react'
import { Clock, ShieldOff, UserX, AlertTriangle } from 'lucide-react'

const boundaries = [
  {
    title: 'Manufactured Urgency',
    icon: Clock,
    desc: 'We can write genuine deadlines, limited availability, or time-sensitive offers when they are real. We do not create false scarcity or fake countdowns simply to pressure someone into acting.',
  },
  {
    title: 'Unsupported Claims',
    icon: ShieldOff,
    desc: 'If a statistic, performance claim, guarantee, certification, or result cannot be supported, it should not become part of the sales argument. We flag those claims instead of dressing them up.',
  },
  {
    title: 'Invented Proof',
    icon: UserX,
    desc: 'Testimonials, customer results, case studies, and numbers should come from real sources. We do not manufacture social proof because the page needs more of it.',
  },
  {
    title: 'Fear Without a Real Basis',
    icon: AlertTriangle,
    desc: 'Real consequences can be explained. Artificial fear designed to make the buyer panic is a different approach. Our goal is to make the case stronger without damaging the trust the business needs after the sale.',
  },
]

export default function NoManufacturedSales() {
  return (
    <section
      id="no-manufactured-sales"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What We Won&apos;t Use to Manufacture a Sale
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Persuasion does not require misleading the buyer.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {boundaries.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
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
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.desc}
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
