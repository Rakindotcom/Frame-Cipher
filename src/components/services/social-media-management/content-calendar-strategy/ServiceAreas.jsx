'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const internationalMarkets = [
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Content Calendar &amp; Strategy Service Areas
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Market &amp; Content Goals
            </PosterButton>
          </div>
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
                Bangladesh
              </h3>
              <div className="mt-3 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                <p>
                  Framecipher is based in Dhaka and provides Content Calendar &amp; Strategy Services for businesses across Bangladesh.
                </p>
                <p>
                  For Bangladeshi businesses, planning can account for local campaigns, audience behavior, seasonal opportunities, business priorities, and Bangla-English communication where relevant to the target audience.
                </p>
              </div>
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
                International Markets
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also work with businesses targeting international markets, including:
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/[0.06] pt-5">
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

              <p className="mt-5 border-t border-white/[0.06] pt-5 text-sm font-normal leading-relaxed text-zinc-300">
                For international campaigns, content planning can account for different audiences, markets, campaigns, communication requirements, and publishing schedules while maintaining consistent brand positioning.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
