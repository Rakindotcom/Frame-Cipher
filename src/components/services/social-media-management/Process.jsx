'use client'

import React from 'react'
import {
  Search,
  Compass,
  PenTool,
  Send,
  TrendingUp,
  RefreshCw,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Social Audit',
    icon: Search,
    body: 'We review your existing profiles, content, audience, engagement, platform mix, and overall social presence. The audit helps identify strengths, gaps, and opportunities before we build the management plan.',
  },
  {
    number: '02',
    title: 'Strategy & Content Planning',
    icon: Compass,
    body: 'We develop your platform mix, content pillars, posting approach, campaign priorities, and monthly content calendar around your business goals.',
  },
  {
    number: '03',
    title: 'Creation & Approval',
    icon: PenTool,
    body: 'Our team creates the agreed content and prepares it for your review. Nothing is published under your brand without the approval process defined for your engagement.',
  },
  {
    number: '04',
    title: 'Publishing & Community Management',
    icon: Send,
    body: 'Approved content is scheduled and published across the selected platforms. We also monitor comments, messages, mentions, and other relevant interactions according to your plan.',
  },
  {
    number: '05',
    title: 'Reporting & Optimization',
    icon: TrendingUp,
    body: 'At the end of each reporting cycle, we review performance and identify what should continue, change, or be tested next. Your strategy evolves based on actual performance rather than assumptions.',
  },
  {
    number: '06',
    title: 'Data-Led Iteration',
    icon: RefreshCw,
    body: 'Your strategy evolves based on actual performance rather than assumptions. Every reporting cycle explains what should continue, what should change, and what should be tested next.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Social Media Management Process.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A structured management process rather than a monthly content drop, so the strategy can improve cycle after cycle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group flex flex-col justify-between bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-[0.14em] tabular-nums text-zinc-500 whitespace-nowrap">
                      PHASE {step.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {step.body}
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
