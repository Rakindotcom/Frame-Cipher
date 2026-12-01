'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const marketsList = [
  'Bangladesh (Eligibility Assessment)',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates (UAE)',
  'India',
  'Saudi Arabia',
  'Other Eligible Markets',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Service Areas.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Framecipher is based in Dhaka, Bangladesh, and provides ChatGPT Ads management for businesses targeting eligible advertising markets.
          </p>
        </div>

        {/* 2-Column Split: Narrative vs Covered Markets Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Eligibility Protocols (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center gap-3">
                <MapPin className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-heading text-xl font-medium text-white">
                  For Bangladesh-Based Businesses
                </h3>
              </div>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Campaign availability depends on the advertiser entity and target market because OpenAI&apos;s Ads Manager availability is determined by the business or ad-account country. We verify the advertiser entity before planning media.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <div className="flex items-center gap-3">
                <Globe className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-heading text-xl font-medium text-white">
                  For International Campaigns
                </h3>
              </div>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                We assess market availability, targeting requirements, language, landing-page readiness, conversion goals, and campaign structure before launch.
              </p>
            </div>
          </div>

          {/* Right Column: Supported Markets Ledger (6 cols) */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <h3 className="font-heading text-xl font-medium text-white">
              Broader Paid Advertising Service Coverage:
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {marketsList.map((m, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/[0.06]">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Check ChatGPT Ads Eligibility &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
