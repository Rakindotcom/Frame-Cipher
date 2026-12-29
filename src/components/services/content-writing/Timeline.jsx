'use client'

import React from 'react'
import { FileText, Clock, Layers, Calendar } from 'lucide-react'

const stages = [
  {
    title: 'Free Content Sample',
    icon: FileText,
    timeframe: '2–3 Business Days',
    desc: 'A short sample is typically delivered within 2–3 business days, subject to scope and availability.',
  },
  {
    title: 'Standard Content Projects',
    icon: Clock,
    timeframe: '3–7 Business Days',
    desc: 'Standard blog posts, website pages, and similar projects commonly take 3–7 business days from confirmed brief to final draft. More research-intensive or specialist projects may require additional time.',
  },
  {
    title: 'Large Website & Catalog Projects',
    icon: Layers,
    timeframe: 'Batch Delivery',
    desc: 'Large website rewrites and ecommerce catalog projects are scheduled in batches based on page count, product volume, research requirements, and priority.',
  },
  {
    title: 'Ongoing Monthly Content',
    icon: Calendar,
    timeframe: 'Monthly Calendar',
    desc: 'Monthly engagements follow an agreed content calendar and production schedule so delivery remains predictable.',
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
            Content Writing Timeline &amp; Delivery
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Timeline is confirmed before work begins.
          </p>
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
