'use client'

import React from 'react'
import { Check, Globe, MapPin } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const areas = [
  {
    eyebrow: 'Domestic market',
    title: 'LinkedIn Ads for Businesses in Bangladesh',
    icon: MapPin,
    body: [
      'Framecipher is based in Dhaka and manages LinkedIn campaigns for businesses targeting professional audiences across Bangladesh.',
      'Because LinkedIn audiences can be narrower than broad consumer platforms, we focus on realistic audience sizing and clear ICP definition rather than promising mass reach.',
    ],
    bullets: [
      'Industry-specific audiences',
      'Job functions and seniority',
      'Company size',
      'Dhaka-focused or nationwide targeting',
      'B2B service demand',
      'Professional messaging',
      'Lead qualification',
      'Local sales processes',
    ],
    tail: 'The objective is to identify where LinkedIn can contribute meaningful value to the sales pipeline rather than assuming every B2B business needs the platform.',
  },
  {
    eyebrow: 'Global delivery',
    title: 'Global LinkedIn Ads Campaigns',
    icon: Globe,
    body: [
      'We also manage LinkedIn campaigns for businesses targeting international B2B audiences across markets such as the US, UK, Australia, Canada, UAE, and other regions.',
      'Rather than treating international B2B audiences as one global pool, we assess each market based on target-account availability, audience size, competitive conditions, sales economics, and commercial opportunity.',
    ],
    bullets: [
      'Country-specific ICP research',
      'Industry and company targeting',
      'Job function and seniority',
      'Market-specific creative',
      'Localized offers',
      'Geographic segmentation',
      'Account-based targeting',
      'Regional budget allocation',
      'Market-level conversion tracking',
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
            LinkedIn Ads for Bangladesh &amp; Global Markets.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            LinkedIn campaign strategy should reflect the market being targeted. Audience availability, industry concentration, professional demographics, competition, and sales behavior can differ between Bangladesh and international markets. Framecipher manages LinkedIn Ads for businesses targeting Bangladesh as well as global B2B markets.
          </p>
        </div>

        {/* 2-Column Market Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-5">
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

                  <h3 className="font-heading text-2xl font-medium text-white">
                    {area.title}
                  </h3>

                  <div className="space-y-3 text-sm md:text-base font-normal leading-relaxed text-zinc-300">
                    {area.body.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <div className="border-t border-white/[0.06] pt-4">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                      {area.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Market Target CTA Banner */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8">
          <p className="max-w-2xl text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Tell us your B2B target market and conversion goal, and we will build the audience and campaign structure around that market.
          </p>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
              Get a Free Consultation &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
