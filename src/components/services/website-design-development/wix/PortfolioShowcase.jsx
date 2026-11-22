'use client'

import React from 'react'
import { Check } from 'lucide-react'

const portfolioShowcase = [
  {
    title: 'Business Websites',
    desc: 'Brand-focused websites designed around services, credibility, lead generation, and easy content management.',
  },
  {
    title: 'Wix Studio Builds',
    desc: 'More customized Wix websites with advanced responsive layouts, structured content, and deeper design control.',
  },
  {
    title: 'CMS & Dynamic Websites',
    desc: 'Content-driven projects that use structured collections and dynamic page templates.',
  },
  {
    title: 'Wix Ecommerce Stores',
    desc: 'Product-focused websites with catalog setup, checkout, payments, and store management.',
  },
  {
    title: 'Redesign Projects',
    desc: 'Existing Wix websites improved through new design, structure, mobile optimization, SEO setup, and better conversion paths.',
  },
]

const caseStudyIncludes = [
  'Business or industry',
  'Website type',
  'Wix Editor or Wix Studio',
  'Project scope',
  'Main functionality',
  'Integrations used',
  'Screenshots',
  'Verified outcomes where available',
]

export default function PortfolioShowcase() {
  return (
    <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What We Showcase in Our Wix Portfolio.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Transparent breakdown of the architectures, capabilities, and delivery scopes across our live client builds.
          </p>
        </div>

        {/* Modality E: 5 Editorial Divided Continuum Rows */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {portfolioShowcase.map((item, idx) => (
            <div
              key={idx}
              className="group py-7 transition-colors duration-200 hover:bg-white/[0.02]"
            >
              <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="md:col-span-1">
                  <span className="font-mono text-xs font-semibold text-purple-600 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Transparency Block */}
        <div className="relative overflow-hidden mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:-top-px before:left-8 before:right-8 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Case Study Transparency
          </span>
          <h3 className="mt-2 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            What Each Case Study Includes
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {caseStudyIncludes.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="text-xs md:text-sm font-normal text-zinc-200 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/[0.08] pt-5 text-xs md:text-sm text-zinc-400 font-normal">
            We only publish measurable results that can be supported by project data.
          </p>
        </div>
      </div>
    </section>
  )
}
