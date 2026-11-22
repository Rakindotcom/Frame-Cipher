'use client'

import React from 'react'

const timelineRows = [
  { project: 'International SEO Audit', duration: '1–2 weeks' },
  { project: 'Single-Market Expansion', duration: '3–6 weeks' },
  { project: 'Multi-Market Setup', duration: '6–12+ weeks' },
  { project: 'Complex Migration', duration: 'Depends on site size and migration scope' },
  { project: 'Ongoing International SEO', duration: 'Continuous' },
]

export default function Timeline() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Realistic Expectations // Time Horizons
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How Long Does International SEO Take?
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            The timeline depends on the number of markets, site size, languages, technical condition, migration requirements, content volume, and amount of localization involved.
          </p>
        </div>

        {/* 2-Column Split: Explanatory Context & Timeline Matrix */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Realistic Narrative */}
          <div className="lg:col-span-6 space-y-4 text-base font-normal leading-relaxed text-zinc-300">
            <p>
              Technical implementation can often be completed within a defined project window, but ranking growth in a new market does not follow a fixed schedule.
            </p>
            <p className="text-zinc-400">
              New markets need time to establish visibility, relevance, authority, and search demand. Performance can also vary based on competition and the strength of existing websites in the target market.
            </p>
            <p className="text-zinc-400">
              We therefore focus on building the right technical and strategic foundation instead of promising a specific ranking date.
            </p>
          </div>

          {/* Right Column: Architectural Table Card */}
          <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <span className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
                Project Scope
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Typical Timeline
              </span>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {timelineRows.map((row) => (
                <div key={row.project} className="py-4 flex items-center justify-between gap-4">
                  <span className="text-sm sm:text-base font-medium text-white">
                    {row.project}
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-purple-400 shrink-0 font-medium">
                    {row.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
