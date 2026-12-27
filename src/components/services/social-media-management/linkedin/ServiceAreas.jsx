'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const bangladeshFocus = [
  'Bangladesh-focused audience research',
  'Local B2B content',
  'Founder-led content',
  'Employer-brand communication',
  'Recruitment content',
  'Industry-specific topics',
  'Local company milestones',
  'Bangladesh market insights',
  'Professional networking opportunities',
]

const internationalFocus = [
  'Audience research',
  'ICP development',
  'Content positioning',
  'Executive positioning',
  'Industry research',
  'Competitor analysis',
  'Language considerations',
  'Cultural context',
  'Publishing schedules',
  'Content themes',
  'Thought leadership',
  'Employer branding',
]

export default function ServiceAreas() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              LinkedIn Management Service Areas
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Framecipher provides LinkedIn management for businesses in Bangladesh and international markets.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your LinkedIn Strategy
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
                LinkedIn Management in Bangladesh
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                For Bangladeshi businesses, we can adapt LinkedIn strategy to local professional audiences, industries, business culture, recruitment needs, and B2B buying behavior. Depending on your business, this can include:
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
                International LinkedIn Management
              </h3>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also support businesses targeting professional audiences outside Bangladesh. International LinkedIn management can include:
              </p>

              <ul className="mt-6 grid gap-y-2.5 gap-x-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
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
                The strategy is adapted to the target market rather than treating every professional audience as one global group.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
