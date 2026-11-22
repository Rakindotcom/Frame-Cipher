'use client'

import React from 'react'
import { Check, Target, Compass, Sliders, Monitor, CircleCheck } from 'lucide-react'

const portfolioPillars = [
  {
    icon: Target,
    title: 'Project Overview',
    desc: 'The business, industry, problem, and project objective.',
  },
  {
    icon: Compass,
    title: 'Technical Approach',
    desc: 'The Next.js architecture, frontend approach, backend requirements, integrations, and other relevant technologies.',
  },
  {
    icon: Sliders,
    title: 'Key Functionality',
    desc: 'Authentication, customer dashboards, admin systems, APIs, ecommerce, CMS, custom workflows, and third-party integrations.',
  },
  {
    icon: Monitor,
    title: 'Project Visuals',
    desc: 'Real application screens, dashboards, responsive interfaces, and important user flows.',
  },
  {
    icon: CircleCheck,
    title: 'Verified Outcomes',
    desc: 'Where project data is available, measurable results such as performance improvements, workflow improvements, conversion changes, or product usage.',
  },
]

const keyFunctionalityList = [
  'Authentication & Role-Based Access',
  'Customer Dashboards & Portals',
  'Admin Management Systems',
  'Custom REST & GraphQL APIs',
  'Headless Ecommerce Architecture',
  'Decoupled Headless CMS Workflows',
  'Complex Business Logic Engines',
  'Third-Party & ERP Integrations',
]

export default function CaseStudyStandards() {
  return (
    <section className="relative isolate border-t border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What Each Custom Case Study Highlights.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Our portfolio demonstrates how custom development solved real business bottlenecks with architectural rigor rather than simply displaying attractive interfaces.
          </p>
        </div>

        {/* Modality E: 5 Editorial Divided Continuum Rows */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {portfolioPillars.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="grid grid-cols-1 gap-4 py-7 sm:py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="flex items-center gap-4 md:col-span-5">
                  <Icon className="h-5 w-5 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300 md:col-span-7">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Key Functionality Demonstrated - Modality B Container */}
        <div className="relative overflow-hidden mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600">
            Architectural Standards
          </span>
          <h3 className="mt-2 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white mb-6">
            Architectural Capabilities Demonstrated
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {keyFunctionalityList.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-sm font-normal text-zinc-200 leading-snug">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <p className="text-xs sm:text-sm text-zinc-400 font-normal">
              We only publish outcomes that can be supported by actual project data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
