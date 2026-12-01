'use client'

import React from 'react'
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
    <section className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Bangladesh &amp; International Experience
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Framecipher provides technical SEO services for businesses across Bangladesh and international markets.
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
                Bangladesh
              </h3>
              <p className="mt-3.5 text-sm font-normal text-zinc-300 leading-relaxed">
                We work with businesses targeting customers in Dhaka and across Bangladesh. Technical recommendations can account for mobile-first browsing, local search requirements, website platforms, hosting environments, and the technical needs of Bangladesh-focused businesses.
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
                International Markets
              </h3>
              <p className="mt-3.5 text-sm font-normal text-zinc-300 leading-relaxed">
                We also support businesses targeting customers in markets including the US, UK, Australia, Canada, and UAE. International technical SEO may require market-specific site structures, hreflang implementation, localized URLs, canonical relationships, international sitemaps, and other technical signals.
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
      </div>
    </section>
  )
}
