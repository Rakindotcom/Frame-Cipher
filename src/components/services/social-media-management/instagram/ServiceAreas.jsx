'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const bangladeshFocus = [
  'Local seasonal campaigns',
  'Bangladesh-specific offers',
  'Bengali content',
  'Local customer questions',
  'Local creator opportunities',
  'Dhaka-focused campaigns',
  'Bangladesh audience behavior',
]

const internationalFocus = [
  'Audience research',
  'Content topics',
  'Messaging',
  'Language considerations',
  'Cultural context',
  'Publishing schedules',
  'Competitor research',
  'Content trends',
  'Creator opportunities',
  'Campaign planning',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Instagram Management Service Areas
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Framecipher provides Instagram management for businesses in Bangladesh and international markets.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Instagram Strategy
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
                Instagram Management in Bangladesh
              </h3>
              <div className="mt-3 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                <p>
                  For Bangladeshi businesses, we can adapt Instagram planning to local audiences, customer behavior, language preferences, cultural context, seasonal campaigns, and market-specific opportunities.
                </p>
                <p>
                  Depending on the brand, content can be developed in English, Bangla, or a suitable combination of both. For relevant businesses, we can also account for:
                </p>
              </div>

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
                International Instagram Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also support businesses targeting audiences outside Bangladesh. International Instagram management can include market-specific:
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                {internationalFocus.map((item) => (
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
                The strategy is adapted to the target market rather than treating every audience as one global group.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
