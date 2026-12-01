'use client'

import React from 'react'
import { Check, Globe, MapPin, Layers } from 'lucide-react'

const markets = [
  {
    eyebrow: 'Market reality',
    title: 'Advertising From Bangladesh',
    icon: MapPin,
    body: [
      'Framecipher is based in Dhaka and manages ChatGPT Ads campaigns for businesses targeting markets where OpenAI advertising is currently available.',
      'This distinction matters for Bangladesh-based businesses. OpenAI\'s current self-service Ads Manager availability list does not include Bangladesh, while markets including the United States, United Kingdom, Canada, Australia, India, Saudi Arabia, and UAE are currently listed as available.',
      'For a Bangladesh-based company, we therefore assess the advertiser entity, target market, account requirements, and current platform eligibility before recommending a campaign. We do not promise access where the platform does not currently provide it.',
    ],
  },
  {
    eyebrow: 'Eligible regions',
    title: 'International Campaigns',
    icon: Globe,
    body: [
      'Bangladesh-based businesses can use Framecipher to plan and manage ChatGPT Ads campaigns for eligible international markets.',
      'The goal is not to copy one campaign across every country. Different markets can have different customer needs, competition, language, costs, offers, and conversion behavior.',
    ],
    listLabel: 'We can structure international campaigns around:',
    bullets: [
      'Country-specific targeting',
      'Market-specific messaging',
      'Local landing pages',
      'Product or service availability',
      'Conversion goals',
      'Budget allocation',
      'International reporting',
    ],
  },
  {
    eyebrow: 'Global delivery',
    title: 'Multi-Market Campaign Management',
    icon: Layers,
    body: [
      'Running campaigns across several countries requires more than changing the location field. We structure multi-market campaigns around meaningful differences between markets.',
      'This makes it easier to understand performance by market rather than hiding meaningful differences inside a single combined campaign.',
    ],
    listLabel: 'That can include:',
    bullets: [
      'Separate country campaigns',
      'Market-specific ad groups',
      'Localized creative',
      'Regional landing pages',
      'Currency considerations',
      'Conversion differences',
      'Budget allocation',
      'Market-level reporting',
    ],
  },
]

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            ChatGPT Ads for Bangladesh &amp; Global Markets.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            OpenAI Ads Manager availability is evaluated by advertiser country and target regions. We structure campaigns around verified eligibility and market dynamics.
          </p>
        </div>

        {/* 3-Column Modality B Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {markets.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                      {area.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl md:text-2xl font-medium text-white">
                    {area.title}
                  </h3>

                  <div className="space-y-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {area.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {area.bullets?.length > 0 && (
                    <div className="border-t border-white/[0.06] pt-4 mt-2">
                      {area.listLabel && (
                        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block mb-2.5 font-semibold">
                          {area.listLabel}
                        </span>
                      )}
                      <ul className="space-y-2 text-sm text-zinc-300">
                        {area.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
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
