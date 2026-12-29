'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const packages = [
  {
    name: 'Per-Piece',
    price: 'From ৳3,000/piece',
    bestFor: 'One-off or occasional needs',
    scope: 'Standard individual content such as selected blog or product-content projects',
    features: [
      'Topic & search-intent alignment',
      'Human drafting & senior editing pass',
      'Brand voice & formatting match',
      'Client review & agreed revisions',
      'Publishing-ready delivery format',
    ],
    highlight: false,
    ctaText: 'Select Per-Piece',
  },
  {
    name: 'Growth',
    price: 'From ৳25,000/month',
    bestFor: 'Businesses building a consistent content pipeline',
    badge: 'Most Popular',
    scope: '4–6 pieces per month across agreed content types',
    features: [
      '4–6 monthly pieces across agreed formats',
      'Keyword & SERP gap research briefs',
      'On-page SEO & internal linking guidance',
      'Consistent editorial calendar schedule',
      'In-house editing & client approval workflow',
    ],
    highlight: true,
    ctaText: 'Select Growth',
  },
  {
    name: 'Full Content Program',
    price: 'From ৳45,000/month',
    bestFor: 'Businesses with ongoing content requirements',
    scope: '8–12 pieces per month, mixed content types, strategy support',
    features: [
      '8–12 monthly pieces across mixed formats',
      'Content strategy & topic cluster planning',
      'SEO blogs, landing pages, emails & case studies',
      'Content refreshes & optimization cycles',
      'Dedicated in-house editorial coordination',
    ],
    highlight: false,
    ctaText: 'Select Full Content Program',
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    bestFor: 'Larger content operations',
    scope: 'High-volume, multi-market, complex, or specialized requirements',
    features: [
      'High-volume or multi-market editorial pipelines',
      'Full website rewrites & large ecommerce catalogs',
      'EN / BN bilingual & regional market adaptation',
      'Custom QA, style guides & CMS delivery',
      'Custom scoping & dedicated turnaround SLAs',
    ],
    highlight: false,
    ctaText: 'Get a Custom Content Quote',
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
            Content Writing Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Content writing pricing depends on the format, research depth, content volume, industry complexity, revision requirements, and whether you need one-time or ongoing support.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Pricing note: These are starting reference prices. Final pricing depends on the actual content type, scope, research requirements, volume, industry, and delivery schedule. Website projects, landing pages, specialist subjects, and large product catalogs may require separate scoping. A free content sample can be requested before a larger engagement so you can evaluate the writing approach and fit.
          </p>
        </div>

        {/* Canonical 4-Column Package Cards Grid (No Comparison Table) */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
