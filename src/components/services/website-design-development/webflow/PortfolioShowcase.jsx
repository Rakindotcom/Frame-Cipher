'use client'

import React from 'react'
import { Check } from 'lucide-react'

const portfolioShowcase = [
  {
    title: 'Design-Forward Marketing Websites',
    desc: 'Webflow websites built around brand identity, responsive design, interactions, and marketing goals.',
  },
  {
    title: 'CMS-Driven Websites',
    desc: 'Projects using structured Collections, reference relationships, dynamic templates, and reusable components.',
  },
  {
    title: 'Figma to Webflow Builds',
    desc: 'Approved Figma designs translated into responsive Webflow experiences with CMS binding and reusable components.',
  },
  {
    title: 'Webflow Migration Projects',
    desc: 'Existing websites moved to Webflow while addressing content, redirects, metadata, structure, and SEO preservation.',
  },
  {
    title: 'Integration-Heavy Webflow Builds',
    desc: 'Projects connecting Webflow with CRM, forms, analytics, booking tools, marketing platforms, APIs, or other business systems.',
  },
]

const caseStudyIncludes = [
  'Business or industry',
  'Project objective',
  'Website type',
  'CMS architecture',
  'Design or Figma source',
  'Webflow features used',
  'Integrations',
  'Custom code where relevant',
  'What Frame Cipher delivered',
  'Verified performance or business outcomes where available',
]

export default function PortfolioShowcase() {
  return (
    <section className="relative isolate border-t border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            What We Showcase in Our Webflow Portfolio.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Real Webflow implementations provide stronger evidence than a list of technologies.
          </p>
        </div>

        {/* Modality E: 5 Editorial Divided Continuum Rows */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {portfolioShowcase.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-4 py-7 sm:py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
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
          ))}
        </div>

        {/* Verification Standards Block */}
        <div className="relative overflow-hidden mt-12 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-purple-600">
            Verification Standards
          </span>
          <h3 className="mt-2 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            What Each Case Study Includes
          </h3>
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {caseStudyIncludes.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-sm font-medium text-white">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs sm:text-sm text-zinc-400 font-normal">
            We only publish measurable results that can be supported by project data.
          </p>
        </div>
      </div>
    </section>
  )
}
