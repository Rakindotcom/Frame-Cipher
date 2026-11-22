'use client'

import React from 'react'
import { Check, Zap } from 'lucide-react'

const performanceAreas = [
  'Rendering strategy',
  'Server and client component boundaries',
  'JavaScript bundle size',
  'Image and asset delivery',
  'Data fetching',
  'Caching and revalidation',
  'API response efficiency',
  'Code splitting',
  'Lazy loading',
  'Mobile performance',
  'Core Web Vitals',
]

export default function Performance() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js Performance &amp; Core Web Vitals.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Performance should be considered during development rather than patched after launch. We focus on the parts of the application that can affect real user experience, including:
          </p>
        </div>

        {/* Modality B Container Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              Optimization Vectors
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {performanceAreas.map((area, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-sm font-normal text-zinc-200 leading-snug">{area}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
              Next.js supports different rendering approaches for different use cases, such as static and dynamic rendering. The right choice depends on whether content is shared, personalized, frequently changing, or data-driven. We focus on measured improvements rather than promising an arbitrary performance score for every project.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
