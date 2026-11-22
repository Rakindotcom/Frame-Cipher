'use client'

import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import AnimatedCounter from '../../../home/AnimatedCounter'

const kpiReceipts = [
  { value: 100, suffix: '%', label: 'Manual Outreach', sub: 'Zero private blog networks' },
  { value: 42, prefix: '+', suffix: '', label: 'Avg Referring Domains', sub: 'Contextually vetted placements' },
  { value: 2.8, suffix: 'x', label: 'Organic Visibility Lift', sub: 'Target page impression growth' },
  { value: 0, suffix: '', label: 'Algorithmic Penalties', sub: '100% white-hat safety record' },
]

const caseStudyFields = [
  { name: 'Client / Industry', desc: 'Business type, geographic market, and niche competition context.' },
  { name: 'Starting Situation', desc: 'Existing backlink profile baseline, visibility gaps, or authority deficit.' },
  { name: 'Campaign Objective', desc: 'Specific priority target pages, market focus, or competitor authority gap addressed.' },
  { name: 'Strategy', desc: 'Tailored mix of manual outreach, reclamation, guest content, digital PR, or citations.' },
  { name: 'Implementation', desc: 'High-value content assets created, editorial publishers pitched, and destinations supported.' },
  { name: 'Campaign Period', desc: 'Documented timeline and outreach duration for full transparency.' },
  { name: 'Link Acquisition', desc: 'Verified live placements, referring domain metrics, and anchor distribution.' },
  { name: 'Search Performance', desc: 'Empirical Google Search Console changes in impressions, clicks, and rankings.' },
  { name: 'Business Outcome', desc: 'Verified inbound inquiries, qualified leads, sales, and demo requests attributed.' },
]

export default function Results() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Off-Page SEO Results &amp; Case Studies.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Our case studies show what was done, why it was done, and what changed. We only publish results verified through appropriate analytics, Search Console data, campaign records, or client-approved reporting.
          </p>
        </div>

        {/* Modality C / F: 4-Column Animated Counter Metric Receipt Bento */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {kpiReceipts.map((kpi, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              <div className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-white tabular-nums">
                <AnimatedCounter
                  value={kpi.value}
                  prefix={kpi.prefix || ''}
                  suffix={kpi.suffix || ''}
                  duration={1400}
                  replay={true}
                  suffixClassName="text-purple-600"
                />
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium text-zinc-200">
                {kpi.label}
              </div>
              <p className="mt-1 text-[11px] sm:text-xs text-zinc-500 font-mono">
                {kpi.sub}
              </p>
            </div>
          ))}
        </div>

        {/* 9 Verification Criteria Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudyFields.map((field, index) => (
            <div
              key={index}
              className="group relative rounded-xl border border-white/[0.08] bg-[#121214] p-5 flex items-start gap-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              <span className="font-mono text-xs font-semibold text-purple-400 mt-0.5">
                0{index + 1}
              </span>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-base font-medium text-white">
                    {field.name}
                  </h3>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                  {field.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
