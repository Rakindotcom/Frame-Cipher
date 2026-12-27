'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Essential Facebook Management',
    price: '৳10,000/mo',
    bestFor: 'Small businesses',
    description:
      'Designed for businesses that need a consistent and professionally maintained Facebook presence.',
    listIntro: 'Includes:',
    features: [
      'Facebook Page management',
      'Content strategy',
      '3 posts per week',
      'Content calendar',
      'Content creation',
      'Scheduling',
      'Basic community management',
      'Comment monitoring',
      'Monthly reporting',
    ],
    highlight: false,
    ctaText: 'Select Essential Plan',
  },
  {
    name: 'Growth Facebook Management',
    price: '৳18,000/mo',
    bestFor: 'Growing businesses',
    badge: 'Most Popular',
    description:
      'Designed for businesses that need more active publishing and customer interaction.',
    listIntro: 'Includes everything in Essential, plus:',
    features: [
      '5 posts per week',
      'Active community management',
      'Review monitoring',
      'Broader content formats',
      'More frequent optimization',
      'Expanded reporting',
      'Ongoing content refinement',
    ],
    highlight: true,
    ctaText: 'Select Growth Plan',
  },
  {
    name: 'Full-Coverage Facebook Management',
    price: '৳28,000/mo',
    bestFor: 'Businesses needing broader management',
    description:
      'Designed for businesses that depend heavily on Facebook for communication and customer engagement.',
    listIntro: 'Includes:',
    features: [
      'Daily content',
      'Broader content formats',
      'Expanded community management',
      'Review management',
      'Priority response coverage',
      'More detailed reporting',
      'Ongoing strategic optimization',
      'Group management where included in scope',
    ],
    highlight: false,
    ctaText: 'Select Full Coverage',
  },
  {
    name: 'Enterprise Facebook Management',
    price: 'Custom',
    bestFor: 'Multi-location / larger brands',
    description:
      'For larger brands, multi-location businesses, and businesses requiring customized workflows.',
    listIntro: 'Scope can include:',
    features: [
      'Multiple Facebook Pages',
      'Location-specific management',
      'Custom content volume',
      'Dedicated coordination',
      'Custom reporting',
      'Custom response requirements',
      'Advanced approval workflows',
      'Strategic reviews',
    ],
    highlight: false,
    ctaText: 'Request a Custom Quote',
  },
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Facebook Management Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our Facebook management pricing depends on content volume, creative requirements, community coverage, response expectations, and the number of Pages or locations.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Ad spend is separate from Facebook management fees. Facebook Ads Management can be added through a separate paid advertising engagement when required.
          </p>
        </div>

        {/* Canonical 4-Column Package Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                pkg.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                {/* Top Row: Package Index + Optional Most Popular Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums">
                    Package 0{idx + 1}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                {/* Solid White H3 Plan Title */}
                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {pkg.name}
                </h3>

                {/* Price */}
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl font-semibold tracking-tight text-white tabular-nums">
                    {pkg.price}
                  </span>
                </div>

                {/* Scope Tray */}
                <div className="mt-4 space-y-2 rounded-xl border border-white/[0.04] bg-white/[0.03] p-3">
                  <p className="text-xs font-normal leading-snug text-zinc-300">
                    {pkg.description}
                  </p>
                  <div className="flex items-center gap-1.5 border-t border-white/[0.04] pt-2 font-mono text-[11px] text-zinc-300">
                    <Users className="h-3.5 w-3.5 text-purple-600 shrink-0" aria-hidden="true" />
                    <span>{pkg.bestFor}</span>
                  </div>
                </div>

                {/* Vertical Deliverables Checklist */}
                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <p className="mb-3 font-mono text-xs text-zinc-400">{pkg.listIntro}</p>
                  <ul className="space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Full-Width High-Contrast Action Button */}
              <div className="mt-8 border-t border-white/[0.06] pt-5">
                <PosterButton
                  href="/contact"
                  variant={pkg.highlight ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  {pkg.ctaText}
                </PosterButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
