'use client'

import React from 'react'
import { Check, Layers, Compass, Sparkles, Activity, Sliders, BarChart3 } from 'lucide-react'

const serviceIcons = [Layers, Compass, Sparkles, Activity, Sliders, BarChart3]

const services = [
  {
    title: 'Account & Campaign Setup',
    body: [
      'A strong ChatGPT Ads campaign starts with the right structure. We organize the campaign around a defined business goal, including campaign objectives, budgets, locations, dates, ad groups, ads, and landing pages.',
    ],
    bullets: [
      'Campaign and ad-group structure',
      'Campaign objective selection',
      'Budget planning',
      'Location targeting',
      'Product or service segmentation',
      'Landing-page alignment',
      'Conversion event planning',
      'Campaign naming and organization',
      'Initial creative structure',
      'Pre-launch readiness checks',
    ],
  },
  {
    title: 'Context & Intent Targeting',
    body: [
      'Context is one of the key differences between ChatGPT Ads and traditional keyword advertising. We develop context hints around genuine customer needs, buying situations, use cases, and product or service relevance.',
    ],
    bullets: [
      'Customer intent',
      'Use cases',
      'Product categories',
      'Service needs',
      'Pain points',
      'Buying situations',
      'Customer characteristics',
      'Geographic relevance',
    ],
  },
  {
    title: 'Ad Creative & Copy',
    body: [
      'ChatGPT Ads appear inside an active research or decision-making environment. The creative therefore needs to communicate value quickly and clearly.',
    ],
    bullets: [
      'Headlines',
      'Descriptions',
      'Image creative',
      'Value propositions',
      'Use-case messaging',
      'Benefit-led variations',
      'Calls to action',
      'Landing-page alignment',
    ],
  },
  {
    title: 'Conversion Tracking & Measurement',
    body: [
      'Advertising without reliable measurement can produce misleading performance data. Framecipher builds the measurement foundation needed to understand what happens after an ad interaction.',
    ],
    bullets: [
      'Conversion event planning',
      'OpenAI Pixel implementation',
      'Conversions API setup',
      'Event validation',
      'UTM tracking',
      'Landing-page analytics',
      'Conversion reporting',
      'Data quality checks',
    ],
  },
  {
    title: 'Campaign Management & Optimization',
    body: [
      'Launching a campaign is only the beginning. We monitor performance and use available data to identify practical opportunities for improvement.',
    ],
    bullets: [
      'Budget adjustments',
      'Ad-group refinement',
      'Context-hint refinement',
      'Creative testing',
      'Landing-page alignment',
      'Bid strategy review',
      'Conversion optimization',
      'Underperforming variation analysis',
      'Campaign structure improvements',
    ],
  },
  {
    title: 'Reporting & Performance Analysis',
    body: [
      'Your reporting should answer business questions, not simply display platform metrics.',
    ],
    bullets: [
      'Impressions',
      'Clicks',
      'CTR',
      'CPC',
      'CPM',
      'Spend',
      'Conversions',
      'Conversion rate',
      'Cost per conversion',
      'Campaign-level trends',
      'Creative performance',
      'Ad-group performance',
      'Landing-page performance',
    ],
  },
]

export default function Includes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Our ChatGPT Ads Management Services.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            ChatGPT Ads management covers campaign setup, context targeting, creative, conversion tracking, optimization, and reporting. Each part is managed as one connected process.
          </p>
        </div>

        {/* 3-Column Modality B Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length]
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
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="space-y-2 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {item.bullets?.length > 0 && (
                    <div className="pt-2">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3">
                        {item.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                            <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
