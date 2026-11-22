'use client'

import React from 'react'
import { Download, Star, Activity } from 'lucide-react'
import { AutoLinks } from '../../../seo/AutoLinks'

const marketBlocks = [
  {
    title: 'Google Penalty Recovery for Bangladeshi Businesses',
    body: 'We support Bangladesh-based businesses, publishers, ecommerce websites, and service companies facing manual actions, organic traffic losses, technical visibility problems, or suspected Google updates.',
    closing:
      'Our review can account for local search behavior, English or Bangla content, Bangladesh-focused SERPs, and the technical condition of the website itself.',
    speed: 'Dhaka HQ',
    tag: 'Local Ecosystem',
    score: 'Bangla & English',
    marketTokens: [
      { name: 'Dhaka', status: 'Primary Hub' },
      { name: 'Chittagong', status: 'Active' },
      { name: 'Sylhet', status: 'Active' },
      { name: 'National SERPs', status: 'Active' },
    ],
  },
  {
    title: 'International SEO Recovery',
    body: 'We also support businesses targeting markets such as the US, UK, Australia, Canada, UAE, and other international markets.',
    closing:
      'Recovery analysis can include country-specific ranking changes, international site structure, regional content, market-level competitors, and other factors affecting organic visibility.',
    speed: 'Global Coverage',
    tag: 'Tier 1 & GCC',
    score: 'Cross-Border',
    marketTokens: [
      { name: 'United States', status: 'Tier 1' },
      { name: 'United Kingdom', status: 'Active' },
      { name: 'Canada & Australia', status: 'Active' },
      { name: 'UAE & Gulf', status: 'Active' },
    ],
  },
]

export default function Markets() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] py-20 sm:py-24 md:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Bangladesh &amp; International Markets.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Search landscape differences demand market-specific recovery strategies across local and global indexes.
          </p>
        </div>

        {/* 2 Market Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {marketBlocks.map((item, index) => (
            <div
              key={item.title}
              className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-purple-600 tracking-wider uppercase">
                  Market 0{index + 1}
                </span>

                <h3 className="mt-3 text-2xl font-medium text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  <AutoLinks currentPath="/services/seo/penalty-recovery" allowed={['/services/website-design-development/ecommerce-website']}>
                    {item.body}
                  </AutoLinks>
                </p>

                {/* Section 13 Geographic Footprint Coverage Nodes */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.marketTokens.map((token) => (
                    <span
                      key={token.name}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{token.name}</span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-zinc-400">{token.status}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Modality B Telemetry Footer (§21.8 & §22.2) */}
              <div className="mt-6 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Download className="h-3 w-3 text-zinc-400" />
                    <span>{item.speed}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-zinc-400" />
                    <span>{item.tag}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Activity className="h-3 w-3 text-purple-600" />
                    <span>{item.score}</span>
                  </span>
                </div>
                <div className="flex items-center gap-1 font-mono text-[10px] text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
                  <span>&gt;_</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
