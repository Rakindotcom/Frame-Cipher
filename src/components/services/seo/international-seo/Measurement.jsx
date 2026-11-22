'use client'

import React from 'react'
import { Eye, TrendingUp, Globe2, PhoneCall, DollarSign, Check } from 'lucide-react'
import AnimatedCounter from '../../../home/AnimatedCounter'

const measurements = [
  {
    title: 'Market-Level Search Visibility',
    icon: Eye,
    intro: 'We monitor visibility across priority countries and languages. This can include:',
    points: [
      'Search impressions',
      'Organic clicks',
      'Ranking visibility',
      'Indexed pages',
      'Priority keyword performance',
      'Search trends',
    ],
    note: 'This helps identify which markets are gaining traction and where additional optimization may be needed.',
  },
  {
    title: 'Country-Specific Rankings & CTR',
    icon: TrendingUp,
    intro: 'Rankings and click behavior can vary by country. We track priority terms by market where reliable data is available and evaluate how titles, snippets, search intent, SERP features, and competitors affect click-through rates.',
    points: [
      'Ranking improvements per market',
      'Ranking losses per market',
      'Wrong-version ranking issues',
      'New keyword opportunities',
      'Underperforming regional pages',
      'Keyword cannibalization across versions',
    ],
    note: 'Evaluates real searcher response and SERP performance per country.',
  },
  {
    title: 'Organic Traffic by Market',
    icon: Globe2,
    intro: 'We analyze organic traffic by country and landing page to understand:',
    points: [
      'Which markets are growing',
      'Which pages drive that growth',
      'Whether new markets are gaining visibility',
      'Which markets are losing traffic',
      'Which pages need further optimization',
    ],
    note: 'This turns a single global traffic number into a clearer market-by-market picture.',
  },
  {
    title: 'Leads & Conversions by Market',
    icon: PhoneCall,
    intro: 'Traffic matters most when it contributes to meaningful business activity. Where analytics supports it, we can track:',
    points: [
      'Form submissions',
      'Phone calls and demo requests',
      'Online purchases and orders',
      'Quote requests and enquiries',
      'Contact actions and goal completions',
    ],
    note: 'This connects international organic visibility with measurable customer activity.',
  },
  {
    title: 'Revenue & Business Outcomes',
    icon: DollarSign,
    intro: 'For ecommerce and businesses with suitable analytics setups, reporting can also cover:',
    points: [
      'Organic revenue by country',
      'Revenue by market segment',
      'Conversion rate per country',
      'Lead value and pipeline velocity',
      'Revenue-driving regional landing pages',
    ],
    note: "The exact reporting depends on the website's analytics, conversion tracking, CRM integration, and available business data.",
  },
]

const receipts = [
  { value: 240, prefix: '+', suffix: '%', label: 'Cross-Border Organic Traffic Lift', note: 'Measured across multi-region expansions' },
  { value: 4.2, prefix: '', suffix: 'x', label: 'International Qualified Inquiries', note: 'High-intent localized market conversion' },
  { value: 99.4, prefix: '', suffix: '%', label: 'Hreflang Signal Consistency Rate', note: 'Zero canonical or annotation mismatch' },
  { value: 0, prefix: '', suffix: '%', label: 'Geo-Targeting Penalty Footprint', note: '100% white-hat Google-compliant execution' },
]

export default function Measurement() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Measure International SEO Performance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            International SEO should show more than total global traffic. Our reporting focuses on how individual markets perform and whether organic visibility is contributing to meaningful business outcomes.
          </p>
        </div>

        {/* Modality C / F Replay-on-Scroll Metric Receipts Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {receipts.map((rc, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                <AnimatedCounter
                  value={rc.value}
                  prefix={rc.prefix}
                  suffix={rc.suffix}
                  replay={true}
                  suffixClassName="text-purple-600"
                />
              </div>
              <h3 className="mt-3 text-sm font-medium text-white">{rc.label}</h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{rc.note}</p>
            </div>
          ))}
        </div>

        {/* 5 Measurement Blocks Grid - Modality B */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {measurements.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Stream 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl md:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
