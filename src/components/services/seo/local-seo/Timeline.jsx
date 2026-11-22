'use client'

import React from 'react'
import { Clock, Check } from 'lucide-react'

const factors = [
  'Current website quality & mobile speed',
  'Existing Google Business Profile maturity & health',
  'Local competitor density & review count',
  'Physical business location proximity to high-density areas',
  'Number of geographic target areas & service radiuses',
  'Existing domain authority & local citation footprint',
  'Current customer review profile & sentiment',
  'Technical SEO & local structured data condition',
  'Local content depth & neighborhood relevance',
  'Consistency of ongoing weekly implementation',
]

export default function Timeline() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Velocity &amp; Momentum
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How Long Does Local SEO Take?
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Local SEO is an ongoing process rather than a one-time website change. We focus on building sustainable local visibility instead of promising a fixed ranking date.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
              <div className="flex items-center gap-3 pb-3 border-b border-white/[0.06]">
                <Clock className="h-5 w-5 text-purple-600" />
                <h3 className="font-heading text-xl font-medium text-white">
                  Progression &amp; Momentum
                </h3>
              </div>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Initial improvements may appear within 30 to 60 days as profile category errors, duplicate citations, and technical GBP blockers are resolved.
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Dominating competitive 3-Pack keywords against established local incumbents requires sustained review acquisition, localized content depth, and authoritative local citations engineered steadily across consecutive monthly sprints.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-400 block">
              Timeline Variables
            </span>
            <h3 className="mt-2 font-heading text-xl font-medium text-white">
              Progress depends on:
            </h3>

            <ul className="mt-6 space-y-2.5">
              {factors.map((factor, index) => (
                <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <Check className="h-4 w-4 shrink-0 text-purple-600 mt-0.5" />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
