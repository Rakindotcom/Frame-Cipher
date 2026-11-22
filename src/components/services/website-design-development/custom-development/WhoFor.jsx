'use client'

import React from 'react'
import { Check } from 'lucide-react'

const scenarioAPoints = [
  'The project needs advanced custom functionality',
  'Performance and SEO are important',
  'The website combines content with application features',
  'Custom authentication or user roles are required',
  'Multiple systems need to communicate',
  'You are building SaaS or a customer portal',
  'A headless architecture makes sense',
  'The product will evolve significantly over time',
]

const scenarioBPoints = [
  'The project is a straightforward business website',
  'Standard ecommerce functionality is enough',
  'The team needs a simple managed editing environment',
  'Existing platform functionality already solves the requirement',
  'The additional cost of custom development is not justified',
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Is Next.js Right for Your Project?
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Next.js is powerful, but custom development should not be the default solution for every website or application. We recommend Next.js when the project benefits from greater control over performance, application architecture, integrations, functionality, or long-term development.
          </p>
        </div>

        {/* 2 Scenarios Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Scenario A */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600">
                Scenario A &middot; Custom Fit
              </span>
              <h3 className="mt-3 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                Next.js Can Be a Strong Fit When:
              </h3>
              <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-zinc-300 font-normal">
                {scenarioAPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scenario B */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Scenario B &middot; Alternative Platforms
              </span>
              <h3 className="mt-3 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                A Platform May Be Better When:
              </h3>
              <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-zinc-300 font-normal">
                {scenarioBPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-500 shrink-0" aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
