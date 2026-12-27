'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'

const bangladeshFocus = [
  'Bangla',
  'English',
  'Natural Banglish where appropriate',
  'Local audience behavior',
  'Local cultural context',
  'Seasonal campaigns',
  'Local offers',
  'Location-specific content',
  'Bangladesh-specific customer questions',
]

const internationalMarkets = [
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'United Arab Emirates',
  'Other agreed markets',
]

const internationalAdaptation = [
  'Local language',
  'Terminology',
  'Cultural references',
  'Audience expectations',
  'Local trends',
  'Publishing windows',
  'Product positioning',
  'Calls to action',
  'Business objectives',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            TikTok Management Service Areas
          </h2>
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
                TikTok Management in Bangladesh
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Framecipher provides TikTok management for businesses in Bangladesh, including businesses targeting Dhaka and other markets across the country. For Bangladesh campaigns, content can be adapted to:
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                {bangladeshFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/[0.06] pt-5 text-sm font-normal leading-relaxed text-zinc-300">
                The objective is to create content that feels natural to the intended Bangladeshi audience.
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
                International TikTok Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also support businesses targeting international audiences. Our international TikTok management can support markets including:
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">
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

              <div className="mt-5 border-t border-white/[0.06] pt-4">
                <p className="mb-3 font-mono text-xs text-zinc-400">
                  International content can be adapted around:
                </p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {internationalAdaptation.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                The strategy is adapted market by market rather than simply publishing the same Bangladesh-focused content everywhere.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
