'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Social Media Management Services in Bangladesh &amp; Worldwide.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Our approach considers the audience and market instead of applying one regional content style everywhere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bangladesh Focus */}
          <div className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <MapPin className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 whitespace-nowrap shrink-0">
                  Domestic Market
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Bangladesh &amp; Local Markets
              </h3>

              <p className="text-sm font-normal text-zinc-300 leading-relaxed">
                Framecipher provides social media management for businesses across Bangladesh, including Dhaka and other major markets.
              </p>

              <p className="text-xs sm:text-sm font-normal text-zinc-400 leading-relaxed">
                For Bangladesh-focused businesses, we can support Bangla, English, or bilingual content depending on the audience and brand strategy.
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>Platform-specific strategy for Bangladesh audience behavior</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>Bangla, English, or bilingual content creation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>Local discovery, customer service, and community engagement</span>
                </li>
              </ul>
            </div>
          </div>

          {/* International Focus */}
          <div className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 space-y-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <Globe className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 whitespace-nowrap shrink-0">
                  Global Delivery
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                International Markets
              </h3>

              <p className="text-sm font-normal text-zinc-300 leading-relaxed">
                We also work with international clients across the US, UK, Australia, Canada, UAE, and other markets.
              </p>

              <p className="text-xs sm:text-sm font-normal text-zinc-400 leading-relaxed">
                For international businesses, content can be planned around market-specific audiences, cultural context, language, and platform behavior.
              </p>

              <ul className="space-y-2.5 pt-4 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>Market-specific cultural context and audience expectations</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>Nuanced language and platform usage per territory</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>Zero generic copy — one regional style is never forced everywhere</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
