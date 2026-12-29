'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const includedStandard = [
  'Business and audience discovery',
  'Messaging strategy',
  'Page-by-page content',
  'Brand voice alignment',
  'Cross-page consistency review',
  'SEO-aware structure',
  'CTA recommendations',
  'Revision based on feedback',
  'Final delivery in the agreed format',
]

const packages = [
  {
    name: 'Single Page',
    price: 'From ৳6,000/page',
    bestFor: 'Individual page projects',
    scope: 'One homepage, About, service, or other agreed website page',
    features: [
      'Discovery & page messaging brief',
      'Full copy for one core website page',
      'Brand voice & audience alignment',
      'SEO-aware headings & CTA copy',
      'Agreed revision round & final delivery',
    ],
    highlight: false,
    ctaText: 'Select Single Page',
  },
  {
    name: 'Core Site Package',
    price: 'From ৳25,000',
    bestFor: 'New or smaller business websites',
    badge: 'Most Popular',
    scope: 'Homepage, About, and up to 3 service pages',
    features: [
      'Homepage + About + up to 3 service pages',
      'Core value proposition & messaging strategy',
      'Cross-page voice & terminology consistency',
      'SEO-aware structure & internal-link plan',
      'Conversion-focused CTAs & revisions',
    ],
    highlight: true,
    ctaText: 'Select Core Site Package',
  },
  {
    name: 'Full Site Package',
    price: 'From ৳45,000',
    bestFor: 'Larger websites with multiple services',
    scope: 'Homepage, About, and up to 8 service pages, including voice guidance',
    features: [
      'Homepage + About + up to 8 service pages',
      'Documented brand voice & tone guidance',
      'Full cross-page quality & consistency audit',
      'Metadata, internal links & FAQ structure',
      'Implementation notes & revision support',
    ],
    highlight: false,
    ctaText: 'Select Full Site Package',
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    bestFor: 'Enterprise and complex websites',
    scope: 'Larger multi-page, multi-brand, specialist, or complex content projects',
    features: [
      'Multi-page, multi-brand or multi-market sites',
      'Stakeholder interviews & specialist research',
      'EN / BN bilingual & regional adaptation',
      'Complete sitemap messaging architecture',
      'Custom scoping & CMS publishing support',
    ],
    highlight: false,
    ctaText: 'Get a Custom Website Content Quote',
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
            Website Content Writing Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Pricing depends on the number of pages, research requirements, messaging strategy, complexity, revision scope, and whether you need individual pages or a complete website content project.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Pricing note: These are starting reference prices. Final pricing depends on the actual page count, research depth, content complexity, specialist requirements, revision scope, CMS publishing, interviews, and delivery schedule.
          </p>
        </div>

        {/* Included With Standard Website Content Projects */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
          <h3 className="font-heading text-lg font-medium tracking-tight text-white">
            Included With Standard Website Content Projects
          </h3>
          <p className="mt-2 text-sm text-zinc-300">
            Depending on the selected package, standard scope can include:
          </p>
          <ul className="mt-4 grid gap-y-2.5 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    Plan 0{idx + 1}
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
                    <span>Suitable for: {pkg.bestFor}</span>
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
