'use client'

import React from 'react'
import {
  Network,
  Target,
  ExternalLink,
  TrendingUp,
  Briefcase,
  ShieldCheck,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const measureAreas = [
  {
    icon: Network,
    title: 'Links & Referring Domains',
    body: 'We track the links that were actually earned and the domains providing them (new links, lost links, unique referring domains, repeated links, and links to different areas). The goal is quality and distribution, not simply increasing total backlink count.',
    telemetry: { speed: 'GSC/Domain', tag: 'Referring', score: 'P0' },
  },
  {
    icon: Target,
    title: 'Target Pages & Placement Coverage',
    body: 'We track where external links are pointing: Are important service pages receiving relevant references? Are research assets attracting citations? Is authority over-concentrated on the homepage? This ensures balanced priority page support.',
    telemetry: { speed: 'Topology', tag: 'Coverage', score: 'P0' },
  },
  {
    icon: ExternalLink,
    title: 'Referral Traffic & Brand Visibility',
    body: 'A relevant publication introduces your brand to a new audience and generates referral visits. Where analytics data is available, we review referral visits, engagement quality, and qualitative exposure such as industry mentions.',
    telemetry: { speed: 'Referral GA4', tag: 'Audience', score: 'P1' },
  },
  {
    icon: TrendingUp,
    title: 'Organic Search Performance',
    body: 'Evaluated alongside Google Search Console data: organic impressions, organic clicks, search visibility, ranking trends, and queries surfacing target pages. We do not falsely attribute every traffic change to link building alone.',
    telemetry: { speed: 'Rank/Clicks', tag: 'Visibility', score: 'P0' },
  },
  {
    icon: Briefcase,
    title: 'Business Outcomes',
    body: 'The most useful outcome is commercial growth: qualified leads, contact enquiries, demo requests, product sales, and referral conversions that connect authority-building directly to your business objectives.',
    telemetry: { speed: 'Conversions', tag: 'Pipeline', score: 'P0' },
  },
]

export default function Measurement() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            How We Measure Off-Page SEO Performance.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Link count alone does not explain whether an off-page campaign is moving in the right direction. We combine placement data with broader search and business metrics where tracking is available.
          </p>
        </div>

        {/* 6 Cards Grid (Modality B Nuxt Module Cards) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {measureAreas.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      MTR_0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-300 font-normal leading-relaxed">
                    {item.body}
                  </p>
                </div>

                {/* Modality B Nuxt Module Telemetry Footer */}
                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1" title="Protocol">
                      <Download className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{item.telemetry.speed}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Domain">
                      <Star className="h-3.5 w-3.5 text-zinc-400" />
                      <span>{item.telemetry.tag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1" title="Severity">
                      <Activity className="h-3.5 w-3.5 text-purple-600" />
                      <span>{item.telemetry.score}</span>
                    </span>
                  </div>

                  <span
                    className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                    aria-hidden="true"
                  >
                    &gt;_
                  </span>
                </div>
              </div>
            )
          })}

          {/* Honest Attribution Philosophy Card */}
          <div className="group relative flex flex-col justify-between rounded-2xl border border-purple-600/30 bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-purple-600/50 hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between pb-4">
                <ShieldCheck
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-purple-400 uppercase tracking-widest">
                  ETHICS_01
                </span>
              </div>
              <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                Honest Attribution
              </h3>
              <p className="mt-3 text-sm text-zinc-300 font-normal leading-relaxed">
                We do not attribute every ranking or traffic change to link building alone. Organic performance is also affected by technical health, content depth, competitive moves, and algorithm updates. Where other factors explain movement, we say so.
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1" title="Protocol">
                  <Download className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Integrity</span>
                </span>
                <span className="inline-flex items-center gap-1" title="Domain">
                  <Star className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Attribution</span>
                </span>
                <span className="inline-flex items-center gap-1" title="Severity">
                  <Activity className="h-3.5 w-3.5 text-purple-600" />
                  <span>SLA</span>
                </span>
              </div>

              <span
                className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors"
                aria-hidden="true"
              >
                &gt;_
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
