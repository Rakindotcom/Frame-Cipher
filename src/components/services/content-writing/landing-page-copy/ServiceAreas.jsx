'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'

const internationalMarkets = [
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'UAE',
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
            Landing Page Copywriting Service Areas
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Bangladesh */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <MapPin
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                Bangladesh
              </h3>

              <div className="mt-3 space-y-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                <p>
                  We provide landing page copywriting for businesses targeting customers across Bangladesh.
                </p>
                <p>
                  Depending on the audience, we can develop English, Bangla, or Bangla-English copy where appropriate.
                </p>
                <p>
                  The language should reflect how the intended audience actually understands the offer rather than simply translating English sentences word for word.
                </p>
              </div>
            </div>
          </article>

          {/* International Markets */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div>
              <div className="flex items-center justify-between">
                <Globe
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
                International Markets
              </h3>

              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                We also work with businesses targeting markets including:
              </p>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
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

              <p className="mt-5 text-sm font-normal leading-relaxed text-zinc-300">
                International landing page copy may require adjustments to terminology, offers, examples, pricing presentation, trust signals, and audience expectations.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
