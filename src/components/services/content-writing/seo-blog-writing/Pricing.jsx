'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const includedStandard = [
  'Keyword and topic research',
  'Search-intent analysis',
  'SEO-oriented content structure',
  'Brand voice alignment',
  'Editing and review',
  'Publish-ready formatting',
]

const packages = [
  {
    name: 'Per-Article',
    price: 'From ৳3,500/article',
    bestFor: 'Occasional content needs',
    scope: 'Individual SEO article within the agreed scope, including keyword/topic research',
    features: [
      'Keyword & topic research included',
      'Search-intent & SERP structure alignment',
      'Human drafting & senior editorial review',
      'Metadata & internal-link recommendations',
      'Publish-ready CMS formatting',
    ],
    highlight: false,
    ctaText: 'Select Per-Article',
  },
  {
    name: 'Growth',
    price: 'From ৳20,000/month',
    bestFor: 'Consistent blog publishing',
    badge: 'Most Popular',
    scope: '4–5 agreed articles per month, with research and SEO structure',
    features: [
      '4–5 SEO articles per month',
      'Monthly keyword, SERP & content gap briefs',
      'On-page SEO & topic-cluster internal linking',
      'Consistent editorial calendar & approval flow',
      'Brand voice alignment & agreed revisions',
    ],
    highlight: true,
    ctaText: 'Select Growth',
  },
  {
    name: 'Comprehensive',
    price: 'From ৳35,000/month',
    bestFor: 'Active content programs',
    scope: '8–10 agreed articles per month, plus selected content refresh support',
    features: [
      '8–10 SEO articles per month',
      'Selected existing content refresh & updates',
      'Full topic-cluster & pillar linking support',
      'Commercial, comparison & how-to formats',
      'Search performance review & next-cycle insights',
    ],
    highlight: false,
    ctaText: 'Select Comprehensive',
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    bestFor: 'Larger content operations',
    scope: 'High-volume, multi-market, specialist, or technically complex content',
    features: [
      'High-volume or multi-market SEO programs',
      'Specialist SME interviews & deep research',
      'EN / BN bilingual & regional SERP adaptation',
      'Large-scale content audits & refresh sprints',
      'Custom CMS publishing & reporting cadence',
    ],
    highlight: false,
    ctaText: 'Get a Custom SEO Content Quote',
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
            SEO &amp; Blog Writing Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Pricing depends on research depth, topic complexity, article requirements, content volume, revision scope, and whether you need individual articles or ongoing support.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Pricing note: These are starting reference prices. Final pricing depends on the actual topic, scope, research requirements, article complexity, volume, revision requirements, and delivery schedule. Specialist subjects, extensive original research, CMS publishing, images, expert interviews, or other additional requirements may require separate scoping.
          </p>
        </div>

        {/* Included With Every Standard Engagement */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
          <h3 className="font-heading text-lg font-medium tracking-tight text-white">
            Included With Every Standard Engagement
          </h3>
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
