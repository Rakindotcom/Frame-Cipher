'use client'

import React from 'react'
import {
  Compass,
  LayoutDashboard,
  PhoneCall,
  Search,
  Briefcase,
} from 'lucide-react'
import AnimatedCounter from '../../../home/AnimatedCounter'

const metrics = [
  {
    icon: Compass,
    title: 'Map Pack & Geo-Grid Visibility',
    desc: 'Monitoring rankings across multi-point geographic grids rather than checking single manual coordinates. Reveals exact strong visibility zones, proximity boundaries, and pockets needing attention.',
  },
  {
    icon: LayoutDashboard,
    title: 'Google Business Profile Interactions',
    desc: 'Tracking verified customer discovery metrics inside Google Business Profile insights: direct vs discovery searches, photo views, profile interactions, and branded search volume.',
  },
  {
    icon: PhoneCall,
    title: 'Calls, Directions & Website Actions',
    desc: 'Connecting search visibility to concrete user intent: tracked phone calls, Google Maps direction requests, booking inquiries, and website link clicks directly from local search results.',
  },
  {
    icon: Search,
    title: 'Organic Local Search Performance',
    desc: 'Measuring standard organic Google Search performance across localized service queries, city landing pages, and commercial queries through Google Search Console impressions and clicks.',
  },
  {
    icon: Briefcase,
    title: 'Leads & Commercial Business Outcomes',
    desc: 'The ultimate bottom-line measurement: qualified walk-ins, quote requests, appointment bookings, and attributed sales opportunities resulting from enhanced local market prominence.',
  },
]

const receipts = [
  { value: 3.4, prefix: '', suffix: 'x', label: 'Average Google Maps Interaction Lift', note: 'Based on 6-month GBP tracking' },
  { value: 68, prefix: '+', suffix: '%', label: 'Direction & Direct Call Surge', note: 'High-intent near-me search queries' },
  { value: 94, prefix: '', suffix: '%', label: 'NAP Directory Consistency Rate', note: 'Verified across premier citation hubs' },
  { value: 100, prefix: '', suffix: '%', label: 'Policy-Compliant Review Management', note: 'Zero fake review penalty footprint' },
]

export default function Measurement() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Accountability &amp; Tracking
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Measure Local SEO Performance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Local SEO performance should be measured through far more than a single manual ranking check. We combine geographic visibility heatmaps with verified customer actions and real business revenue outcomes.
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

        {/* 5 Metrics Cards Grid - Modality B Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.desc}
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
