'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { MapPin, Globe2, Check } from 'lucide-react'

const bdRegions = [
  'Dhaka (ECB Chattar HQ)',
  'Chattogram Hub',
  'Sylhet Region',
  'Rajshahi & Bogura',
  'Khulna & Barishal',
  'Nationwide Scale',
]

const globalRegions = [
  'United States (EST/PST)',
  'United Kingdom (GMT)',
  'Australia (AEST)',
  'Canada (EST/CST)',
  'United Arab Emirates (GST)',
  'European Union (CET)',
]

export default function ServiceAreas() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Pure Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Service Areas in Bangladesh and International Markets.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Framecipher provides SEO services for businesses targeting customers across Bangladesh and international markets. We adapt our strategy to your audience, search behavior, competition, and business goals.
          </p>
        </div>

        {/* Section 13: 2-Column Continuum Matrix with Shared 1px Hairlines */}
        <div className="grid grid-cols-1 border-t border-l border-white/[0.08] md:grid-cols-2">
          {/* Bangladesh */}
          <article className="group flex flex-col justify-between border-r border-b border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-colors duration-200 hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-purple-600" aria-hidden="true" />
                  <span className="font-mono text-xs text-purple-400 uppercase tracking-wider">Domestic Reach</span>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>
              <h3 className="mt-5 font-heading text-xl sm:text-2xl font-medium text-white tracking-tight">
                SEO Services Across Bangladesh
              </h3>
              <p className="mt-3.5 text-sm font-normal text-zinc-300 leading-relaxed">
                We help businesses across Bangladesh, including Dhaka and other major cities, improve organic visibility through local SEO, keyword research, technical SEO, content optimization, Google Business Profile optimization, and competitor analysis. We support businesses targeting local areas, multiple cities, or customers nationwide.
              </p>
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block mb-3 whitespace-nowrap shrink-0">
                  Key Coverage Nodes
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {bdRegions.map((region) => (
                    <div key={region} className="flex items-center gap-2 text-xs text-zinc-300">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" strokeWidth={2.5} />
                      <span>{region}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* International Markets */}
          <article className="group flex flex-col justify-between border-r border-b border-white/[0.08] bg-[#121214] p-8 sm:p-10 transition-colors duration-200 hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-purple-600" aria-hidden="true" />
                  <span className="font-mono text-xs text-purple-400 uppercase tracking-wider">Global Execution</span>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>
              <h3 className="mt-5 font-heading text-xl sm:text-2xl font-medium text-white tracking-tight">
                International SEO Services
              </h3>
              <p className="mt-3.5 text-sm font-normal text-zinc-300 leading-relaxed">
                We help businesses target international markets, including the US, UK, Australia, Canada, and UAE. Our approach includes market-specific keyword research, localized content, technical SEO, international site architecture, and competitor analysis based on each target market.
              </p>
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block mb-3 whitespace-nowrap shrink-0">
                  Operating Timezones &amp; Markets
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {globalRegions.map((region) => (
                    <div key={region} className="flex items-center gap-2 text-xs text-zinc-300">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" strokeWidth={2.5} />
                      <span>{region}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10">
          <PosterButton href="/contact" variant="primary">
            Start Your SEO Strategy &rarr;
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
