'use client'

import React from 'react'
import { Clock, ShieldCheck } from 'lucide-react'

const timelineFactors = [
  'Number of pages',
  'Existing content quality',
  'Search-intent research requirements',
  'Keyword mapping complexity',
  'Content-writing requirements',
  'Internal-linking scope',
  'Client review and approval time',
  'Development requirements',
  'Number of target markets',
  'Ecommerce or product-page complexity',
]

export default function Timeline() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Long Does On-Page SEO Take?
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The timeline depends on the number of pages, content condition, research requirements, approval process, and amount of implementation involved.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column (7 cols): Timeframes & Measurable Changes */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <Clock className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                  Implementation Horizons
                </span>
              </div>
              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
                A single-page optimization project may take around 3–5 business days. A standard website with up to 10 pages may take around 2–3 weeks, while larger projects involving 10–30 pages can take 4–6 weeks or longer.
              </p>
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
                Search visibility can change after optimized pages are crawled and reprocessed, but there is no fixed ranking timeline. Results vary based on competition, website authority, query demand, existing visibility, and other SEO factors.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 flex items-start gap-4">
              <ShieldCheck className="h-6 w-6 shrink-0 text-purple-600 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
              <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                Intent-aligned pages build sustainable rank stability that resists search engine algorithm changes far better than superficial keyword targeting.
              </p>
            </div>
          </div>

          {/* Right Column (5 cols): Factors */}
          <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
            <h3 className="font-heading text-xl font-medium tracking-tight text-white">
              Typical factors include:
            </h3>
            <p className="mt-1 text-xs font-mono text-zinc-400">
              Key variables influencing engineering turnaround
            </p>

            <div className="mt-6 space-y-2.5">
              {timelineFactors.map((factor, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0 text-sm font-normal text-zinc-200"
                >
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{factor}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
