'use client'

import React from 'react'
import { Check, MapPin, Globe } from 'lucide-react'

const internationalMarkets = [
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
]

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Content Strategy Service Areas
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Framecipher provides content strategy services for businesses in Bangladesh
            and international markets.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <MapPin
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                Dhaka &amp; Nationwide
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              We build strategies for businesses operating in Dhaka and across Bangladesh,
              with planning that considers local audiences, available resources,
              competitive conditions, and realistic production capacity.
            </p>
          </article>

          <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Globe
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                Global Markets
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
              International Markets
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              We also support businesses targeting markets such as:
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
              {internationalMarkets.map((market) => (
                <li
                  key={market}
                  className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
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

            <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
              For multi-market businesses, the strategy can account for market-specific
              audiences, search behavior, content requirements, and competitive
              differences.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
