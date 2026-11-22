'use client'

import React from 'react'
import {
  Users2,
  Workflow,
  Globe,
  FileCheck,
} from 'lucide-react'

const reasons = [
  {
    icon: Users2,
    title: 'One In-House Team',
    desc: 'Your local SEO strategy stays with one integrated team instead of passing between disconnected freelancers. We unify technical web development, copywriting, citation building, and GBP management under one roof.',
  },
  {
    icon: Workflow,
    title: 'Connected Local Strategy',
    desc: 'We never treat your Google Business Profile, website, local citations, and customer reviews as siloed tasks. Every signal is harmonized to build an airtight local customer journey from Map discovery to booking.',
  },
  {
    icon: Globe,
    title: 'Bangladesh & International Experience',
    desc: 'Based in Dhaka, we manage campaigns across major Bangladeshi urban centers as well as competitive multi-location international markets across the US, UK, Australia, Canada, and UAE.',
  },
  {
    icon: FileCheck,
    title: 'Transparent Reporting',
    desc: 'You receive clear, actionable reporting focused on real metrics that matter: geo-grid ranking movements, phone calls, direction requests, and verified customer inquiries, free of vanity metrics.',
  },
]

export default function WhyChoose() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            The Framecipher Standard
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Why Choose Framecipher for Local SEO.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Local SEO works best when every layer of your digital presence works in unison. We deliver integrated local dominance designed to outlast algorithmic volatility.
          </p>
        </div>

        {/* 4 Pillars Grid - Modality B Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, idx) => {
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
