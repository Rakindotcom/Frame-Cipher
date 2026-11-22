'use client'

import React from 'react'
import {
  SearchCode,
  Target,
  Sliders,
  FileSpreadsheet,
  Award,
  Activity,
} from 'lucide-react'

const steps = [
  {
    icon: SearchCode,
    title: 'Local Search Audit',
    desc: 'We examine your existing Google Business Profile, website landing pages, citations, NAP consistency, review health, local competitors, and technical crawlability to establish an empirical performance baseline.',
  },
  {
    icon: Target,
    title: 'Keyword & Competitor Analysis',
    desc: 'We identify neighborhood and service search terms that matter to your business, map commercial intent to specific assets, and analyze top local 3-Pack competitors to find exploitable visibility gaps.',
  },
  {
    icon: Sliders,
    title: 'GBP & Website Optimization',
    desc: 'We optimize primary/secondary categories, service catalogues, descriptions, and media on your GBP, while optimizing on-page service/location landing pages, schema markup, and conversion paths on your site.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Citation & Reputation Work',
    desc: 'We clean up inaccurate and duplicate citations across premier local and industry platforms, and implement policy-compliant customer feedback and review generation systems.',
  },
  {
    icon: Award,
    title: 'Local Authority Development',
    desc: 'We earn localized backlinks through relevant local publications, trade associations, chamber of commerce listings, community sponsorships, and local digital PR.',
  },
  {
    icon: Activity,
    title: 'Geo-Grid Tracking & Refinement',
    desc: 'We continuously monitor geographic Map Pack rank movements across multi-kilometer geo-grids, analyzing drop-offs to refine local content, categories, and authority outreach.',
  },
]

export default function Process() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Execution Methodology
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Approach Local SEO.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Our process moves systematically from research and diagnosis to on-site implementation, citation authority, geo-grid tracking, and iterative local refinement.
          </p>
        </div>

        {/* 6 Steps Grid - Modality B Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = step.icon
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
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {step.desc}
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
