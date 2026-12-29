'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const includedStandard = [
  'Client interview',
  'Internal research',
  'Case study structure',
  'Writing and editing',
  'Data and quote integration',
  'Review and revisions',
  'Approval coordination',
]

const packages = [
  {
    name: 'Single Case Study',
    price: '৳12,000',
    bestFor: 'One customer success story',
    features: [
      'Research & client interview',
      'Long-form case study',
      'Revisions',
      'Approval coordination',
    ],
    highlight: false,
    ctaText: 'Get a Custom Quote',
  },
  {
    name: 'Case Study + Formats',
    price: '৳18,000',
    bestFor: 'Sales and marketing teams',
    badge: 'Most Popular',
    features: [
      'Full case study',
      'Short-form summary',
      'Additional marketing adaptations',
      'Revisions & approval coordination',
    ],
    highlight: true,
    ctaText: 'Get a Custom Quote',
  },
  {
    name: 'Case Study Library',
    price: '৳45,000',
    bestFor: 'Businesses building a proof library',
    features: [
      '3–5 case studies',
      'Story prioritization',
      'Coordinated research & interviews',
      'Approval coordination',
    ],
    highlight: false,
    ctaText: 'Get a Custom Quote',
  },
  {
    name: 'Ongoing Case Study Program',
    price: 'Custom Quote',
    bestFor: 'Businesses producing case studies regularly',
    features: [
      'Continuous customer-story research',
      'Ongoing writing & editing',
      'Multi-format sales adaptations',
      'Dedicated approval workflow',
    ],
    highlight: false,
    ctaText: 'Get a Custom Quote',
  },
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Case Study Writing Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Case study pricing depends on the amount of research, interview requirements,
            complexity of the project, number of stakeholders, formats required, and
            whether you need one case study or an ongoing program.
          </p>
        </div>

        {/* Included in the standard scope */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
          <h3 className="font-heading text-lg font-semibold tracking-tight text-white">
            Included in the standard scope
          </h3>
          <ul className="mt-4 grid gap-y-2.5 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {includedStandard.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
              >
                <Check
                  className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4-Column Canonical Pricing Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className={`relative flex h-full flex-col rounded-2xl border p-6 sm:p-7 transition-colors duration-200 ${
                pkg.highlight
                  ? 'border-purple-600/60 bg-[#141418] hover:border-purple-500/80'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums">
                  Package 0{idx + 1}
                </span>
                {pkg.badge && (
                  <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-white">
                {pkg.name}
              </h3>

              <div className="mt-4">
                <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {pkg.price}
                </span>
              </div>

              <div className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                <div className="flex items-start gap-2 text-xs text-zinc-300">
                  <Users
                    className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Best for: {pkg.bestFor}</span>
                </div>
              </div>

              <ul className="mt-5 mb-7 flex-1 space-y-2.5 border-t border-white/[0.06] pt-5">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <PosterButton
                href="/contact"
                variant={pkg.highlight ? 'primary' : 'outline'}
                className="w-full justify-center"
              >
                {pkg.ctaText}
              </PosterButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
