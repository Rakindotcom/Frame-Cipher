'use client'

import React from 'react'
import { Check, Compass, Users, FileText, Wrench, Rocket, Sliders, TrendingUp } from 'lucide-react'

const stepIcons = [Compass, Users, FileText, Wrench, Rocket, Sliders, TrendingUp]

const steps = [
  {
    title: 'ICP, Sales Process & Goal Definition',
    body: [
      'We begin with the customer you want to acquire, how they buy, who influences the decision, and what your sales team considers a qualified opportunity.',
      'For existing accounts, we review campaign history, targeting, conversion data, creative, spend, and lead quality before recommending major changes.',
    ],
  },
  {
    title: 'Audience, Account & Buying Committee Research',
    body: [
      'We map the target industries, companies, job functions, seniority, locations, buying-committee roles, target-account lists, existing customer data, and retargeting audiences.',
    ],
  },
  {
    title: 'Campaign & Creative Planning',
    body: [
      'We define the campaign objective, audience, format, offer, creative direction, conversion path, and budget around the sales stage being targeted.',
    ],
  },
  {
    title: 'Tracking & CRM Setup',
    body: [
      'We configure or validate the tracking systems that connect advertising to business outcomes.',
    ],
    bullets: [
      'Insight Tag',
      'Conversion tracking',
      'Conversions API',
      'Lead Gen Forms',
      'CRM connections',
      'UTM parameters',
      'Qualified-lead events',
      'Conversion definitions',
    ],
  },
  {
    title: 'Launch & Initial Learning',
    body: [
      'After launch, we monitor delivery, audience size, engagement, conversions, lead quality, and budget utilization.',
    ],
  },
  {
    title: 'Testing & Lead Quality Optimization',
    body: [
      'We test meaningful variables across the campaign.',
    ],
    bullets: [
      'Audience segments',
      'Offers',
      'Creative angles',
      'Ad formats',
      'CTAs',
      'Form structure',
      'Landing pages',
      'Retargeting approaches',
    ],
  },
  {
    title: 'Reporting, Sales Feedback & Scaling',
    body: [
      'Reporting is connected to what the sales team can use. We review lead quality and sales feedback alongside campaign performance, then identify opportunities to scale qualified audiences, expand target accounts, improve creative, strengthen retargeting, enter new markets, improve measurement, and reallocate budget.',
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
            How We Manage LinkedIn Ads.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Campaigns are built, launched, measured, and scaled through a structured process so decisions are driven by evidence rather than assumptions.
          </p>
        </div>

        {/* 7-Stage Modality B Grid */}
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
                      Stage 0{index + 1}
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
