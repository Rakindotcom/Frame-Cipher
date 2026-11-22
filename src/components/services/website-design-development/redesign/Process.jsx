'use client'

import React from 'react'
import {
  Search,
  Compass,
  SlidersHorizontal,
  Network,
  Palette,
  Code,
  ShieldCheck,
  Rocket,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Current-Site Audit',
    description: 'We review the existing website across technical performance, UX, content, SEO, analytics, structure, and conversion paths.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Redesign Strategy & Priorities',
    description: 'We turn the audit findings into a practical plan that separates important problems from improvements that can wait.',
  },
  {
    number: '03',
    icon: SlidersHorizontal,
    title: 'Keep, Change or Rebuild',
    description: 'We identify what should stay, what needs improvement, what should be consolidated, and what requires a deeper technical rebuild.',
  },
  {
    number: '04',
    icon: Network,
    title: 'UX & Information Architecture',
    description: 'We restructure navigation, page hierarchy, user journeys, and content relationships where the existing structure creates friction.',
  },
  {
    number: '05',
    icon: Palette,
    title: 'Visual Design',
    description: 'We create the new interface around the agreed strategy instead of designing first and figuring out the problems later.',
  },
  {
    number: '06',
    icon: Code,
    title: 'Development & Migration',
    description: 'The approved design is rebuilt on the existing platform or migrated to a better-suited platform when necessary.',
  },
  {
    number: '07',
    icon: ShieldCheck,
    title: 'SEO QA & Pre-Launch Testing',
    description: 'We validate redirects, URLs, metadata, canonicals, structured data, indexability, forms, tracking, mobile behavior, and functionality.',
  },
  {
    number: '08',
    icon: Rocket,
    title: 'Launch & Monitoring',
    description: 'We launch the redesigned website and monitor important technical, search, performance, and functionality signals afterward.',
  },
]

export default function Process() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Approach a Website Redesign.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Our process is built around diagnosing before rebuilding, so major changes have a clear reason behind them.
          </p>
        </div>

        {/* 8 Steps Grid - Modality B Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent min-h-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600" strokeWidth={1.75} />
                    <span className="font-mono text-xs tabular-nums text-zinc-600">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-medium text-white">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-6 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
