'use client'

import React from 'react'
import {
  ShoppingBag,
  Target,
  Briefcase,
  MapPin,
  Cpu,
  TrendingUp,
  Building2,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const audiences = [
  {
    icon: ShoppingBag,
    num: '01',
    title: 'Ecommerce',
    body: 'For ecommerce businesses, we focus on product discovery, purchase intent, shopping campaigns, catalog advertising, remarketing, creative testing, and conversion efficiency. Campaign decisions are connected to product value, margins, average order value, and customer acquisition economics.',
    telemetry: { speed: 'Catalog', tag: 'ROAS', score: 'P01' },
  },
  {
    icon: Target,
    num: '02',
    title: 'Lead Generation',
    body: 'For service businesses and other lead-driven companies, the goal is not to collect as many forms as possible. We focus on generating relevant inquiries that match the business\'s actual service area, customer profile, offer, and sales process. Lead quality feeds directly back into campaign optimization.',
    telemetry: { speed: 'High Intent', tag: 'CPQL', score: 'P01' },
  },
  {
    icon: Briefcase,
    num: '03',
    title: 'B2B',
    body: 'B2B campaigns require more deliberate audience selection, stronger educational messaging, longer consideration periods, and careful lead evaluation. We structure campaigns around decision-makers, industries, account characteristics, search intent, and buying journey stages.',
    telemetry: { speed: 'ABM Search', tag: 'Pipeline', score: 'P02' },
  },
  {
    icon: MapPin,
    num: '04',
    title: 'Local Businesses',
    body: 'Local businesses can use paid advertising to generate calls, bookings, inquiries, store visits, service requests, and local product demand. Campaigns are structured around relevant locations, service areas, local intent, and high-value customer actions.',
    telemetry: { speed: 'Geo Fence', tag: 'Calls', score: 'P01' },
  },
  {
    icon: Cpu,
    num: '05',
    title: 'SaaS & Technology',
    body: 'SaaS and technology companies balance acquisition cost against trial quality, activation, retention, and customer value. Paid campaigns support product discovery, demo requests, trials, sign-ups, remarketing, and targeted acquisition tied to the customer journey.',
    telemetry: { speed: 'CAC Model', tag: 'Sign-Ups', score: 'P01' },
  },
  {
    icon: TrendingUp,
    num: '06',
    title: 'Startups & Growth Businesses',
    body: 'Startups need to learn quickly which audiences, offers, channels, and messages produce viable customer acquisition. We use testing and empirical measurement to identify what deserves additional budget rather than assuming scale should come first.',
    telemetry: { speed: 'Rapid Test', tag: 'Scale', score: 'P02' },
  },
  {
    icon: Building2,
    num: '07',
    title: 'Established Brands',
    body: 'Larger businesses need multi-platform, multi-market, multi-product, or multi-team campaign management. We structure paid media around different business units, markets, audience segments, and conversion objectives with centralized reporting.',
    telemetry: { speed: 'Multi Market', tag: 'Enterprise', score: 'P01' },
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Who We Help With Paid Advertising.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Paid advertising can serve very different business models. Campaign strategy should reflect those differences.
          </p>
        </div>

        {/* Blueprint Matrix Grid (Modality B, 7 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Vertical {item.num}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] text-zinc-400 min-w-0 overflow-hidden">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Download className="h-3 w-3 text-zinc-400" />
                      <span>{item.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Star className="h-3 w-3 text-zinc-400" />
                      <span>{item.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Activity className="h-3 w-3 text-purple-600" />
                      <span>{item.telemetry.score}</span>
                    </span>
                  </div>
                  <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
