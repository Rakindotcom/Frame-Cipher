'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'

const bangladeshLocations = [
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Gazipur',
  'Narayanganj',
  'Rajshahi',
  'Khulna',
  'Other locations across Bangladesh',
]

const internationalMarkets = [
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
  'Other locations across the world',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            YouTube Management Service Areas
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Framecipher provides YouTube management for businesses in Bangladesh and international markets.
          </p>
        </div>

        {/* 2-Column Geographic Footprint Matrix */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Domestic: Bangladesh */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <MapPin
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                YouTube Management in Bangladesh
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We work with businesses across Bangladesh, including:
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/[0.06] pt-5">
                {bangladeshLocations.map((location) => (
                  <li
                    key={location}
                    className="flex items-start gap-2 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{location}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/[0.06] pt-5 text-sm font-normal leading-relaxed text-zinc-300">
                Our Bangladesh-focused strategies can account for local audiences, customer behavior, language, market conditions, and business objectives.
              </p>
            </div>
          </article>

          {/* International Markets */}
          <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Globe
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                International YouTube Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also support businesses targeting international audiences, including markets such as:
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/[0.06] pt-5">
                {internationalMarkets.map((market) => (
                  <li
                    key={market}
                    className="flex items-start gap-2 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{market}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/[0.06] pt-5 text-sm font-normal leading-relaxed text-zinc-300">
                International YouTube management can include market-specific audience research, content planning, search optimization, positioning, and conversion strategy.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
