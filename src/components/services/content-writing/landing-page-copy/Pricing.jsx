'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const standardDeliverables = [
  'Offer and audience research',
  'Traffic-source review',
  'Message strategy',
  'Landing page structure',
  'Full page copy',
  'Headline and CTA development',
  'Objection handling',
  'Proof placement recommendations',
  'SEO-aware recommendations',
  'One agreed revision round',
]

const packages = [
  {
    name: 'Single Landing Page',
    price: '৳10,000/page',
    bestFor: 'Single campaigns and focused offers',
    scope: 'Research, strategy, structure, full copy, 1 revision round',
    features: [
      'Offer, audience & traffic-source research',
      'Full conversion-focused landing page copy',
      'Headline, subheadline & CTA microcopy',
      'Objection handling & proof placement notes',
      '1 agreed revision round included',
    ],
    highlight: false,
    ctaText: 'Select Single Landing Page',
  },
  {
    name: 'Landing Page + Variants',
    price: '৳15,000/page',
    bestFor: 'Campaigns requiring testing',
    badge: 'Most Popular',
    scope: 'Landing page copy plus agreed copy variants',
    features: [
      'Complete landing page copy & structure',
      'Alternative headline & hero test variants',
      'CTA & offer-framing variations for A/B tests',
      'Message match across paid ad angles',
      'SEO-aware structure & 1 revision round',
    ],
    highlight: true,
    ctaText: 'Select Landing Page + Variants',
  },
  {
    name: 'Multi-Page Campaign',
    price: 'Custom',
    bestFor: 'Larger campaigns and multiple audiences',
    scope: 'Multiple campaign-specific pages and messaging variations',
    features: [
      'Multiple dedicated campaign landing pages',
      'Audience-segmented messaging & hooks',
      'Aligned across Google, Meta & LinkedIn Ads',
      'Consistent brand voice & conversion hierarchy',
      'Custom scoping & coordinated delivery',
    ],
    highlight: false,
    ctaText: 'Request a Custom Quote',
  },
  {
    name: 'Ongoing Copy Optimization',
    price: 'Custom',
    bestFor: 'Active campaigns with sufficient traffic',
    scope: 'Test hypotheses, variants, refinements, and ongoing copy support',
    features: [
      'Hypothesis-driven copy test iterations',
      'New headline, CTA & section variants',
      'Refinements informed by campaign data',
      'New campaign & seasonal launch pages',
      'Ongoing conversion copy partnership',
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
            Landing Page Copywriting Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Pricing depends on the offer, research requirements, page length, complexity, traffic source, number of stakeholders, and testing requirements.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Design, development, analytics implementation, ad management, and testing-platform setup are quoted separately unless specifically included.
          </p>
        </div>

        {/* Standard Deliverables */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
          <h3 className="font-heading text-lg font-medium tracking-tight text-white">
            Standard Deliverables
          </h3>
          <p className="mt-2 text-sm text-zinc-300">
            Depending on the selected package, the scope can include:
          </p>
          <ul className="mt-4 grid gap-y-2.5 gap-x-6 sm:grid-cols-2 lg:grid-cols-5">
            {standardDeliverables.map((item) => (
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

        {/* Canonical 4-Column Package Cards Grid (No Comparison Table) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                pkg.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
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

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                    {pkg.price}
                  </span>
                </div>

                <div className="mt-4 space-y-2 rounded-xl border border-white/[0.04] bg-white/[0.03] p-3">
                  <p className="text-xs font-normal leading-snug text-zinc-300">
                    {pkg.scope}
                  </p>
                  <div className="flex items-start gap-1.5 border-t border-white/[0.04] pt-2 font-mono text-[11px] text-zinc-300">
                    <Users className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Best for: {pkg.bestFor}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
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
