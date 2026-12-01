'use client'

import React from 'react'
import { Check, Compass, Wrench, Sparkles, Rocket, Sliders } from 'lucide-react'

const stepIcons = [Compass, Wrench, Sparkles, Rocket, Sliders]

const steps = [
  {
    title: 'Discovery & Readiness Assessment',
    body: [
      'We start by understanding the business, target market, offer, customer journey, website, conversion goal, and current advertising setup.',
      'We also review current ChatGPT Ads availability and account requirements relevant to the campaign.',
    ],
  },
  {
    title: 'Account & Tracking Setup',
    body: [
      'We prepare the campaign structure and measurement foundation required for the engagement.',
    ],
    bullets: [
      'Campaign setup',
      'Ad groups',
      'Conversion events',
      'Tracking parameters',
      'OpenAI Pixel',
      'Conversions API',
      'Analytics alignment',
    ],
  },
  {
    title: 'Campaign & Creative Development',
    body: [
      'We build the campaign around a defined business objective.',
    ],
    bullets: [
      'Campaign structure',
      'Ad groups',
      'Context hints',
      'Creative variations',
      'Landing-page alignment',
      'Conversion setup',
      'Initial testing plan',
    ],
  },
  {
    title: 'Launch & Data Collection',
    body: [
      'Once the campaign is ready and the account is eligible, we launch within the available platform requirements and monitor early delivery.',
      'We look for enough useful data to identify meaningful patterns.',
    ],
  },
  {
    title: 'Optimization & Reporting',
    body: [
      'We review campaign performance and make controlled improvements. That can include refining context, adjusting budgets, testing new creative, improving conversion measurement, reviewing landing-page performance, or changing campaign structure.',
    ],
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Our ChatGPT Ads Management Process.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A controlled, five-phase management framework designed to move from readiness assessment to disciplined campaign scaling.
          </p>
        </div>

        {/* 5-Stage Modality B Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length]
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                      Phase 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>

                  <div className="space-y-2 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {step.bullets?.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3">
                      {step.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                          <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
