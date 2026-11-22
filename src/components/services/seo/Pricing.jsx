'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { Check } from 'lucide-react'

const packages = [
  {
    name: 'Essential SEO',
    price: '৳25,000',
    frequency: 'per month',
    bestFor: 'Small businesses and single-location websites',
    features: [
      'On-page SEO optimization',
      'Basic technical SEO fixes',
      'Focused keyword research',
      'Monthly performance reporting',
    ],
    popular: false,
  },
  {
    name: 'Growth SEO',
    price: '৳45,000',
    frequency: 'per month',
    bestFor: 'Growing businesses and larger websites',
    features: [
      'Full technical SEO implementation',
      'Strategic content planning & briefs',
      'Comprehensive on-page optimization',
      'High-intent authority building',
      'Google Maps & local SEO coverage',
    ],
    popular: true,
  },
  {
    name: 'Ecommerce / Advanced',
    price: '৳75,000',
    frequency: 'per month',
    bestFor: 'Online stores and competitive industries',
    features: [
      'Ecommerce catalog & facet optimization',
      'Advanced technical & rendering fixes',
      'Topical authority & content engine',
      'Contextual authority acquisition',
      'AI search optimization (AEO/GEO)',
    ],
    popular: false,
  },
  {
    name: 'Enterprise / Global',
    price: 'Custom Quote',
    frequency: 'tailored scope',
    bestFor: 'Large catalogs or international multi-market websites',
    features: [
      'Multi-market & hreflang architecture',
      'Advanced technical & Next.js SSR audits',
      'International localization & authority',
      'Dedicated analytics & log telemetry',
      'Custom SLA & rapid issue recovery',
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Pure Left-Aligned Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            SEO Pricing in Bangladesh.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            SEO pricing depends on website size, technical condition, competition, target market, content requirements, authority-building needs, and the level of ongoing support required.
          </p>
        </div>

        {/* 4-Tier Pricing Grid (Modality B Cards) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-colors duration-200 hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                pkg.popular
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    Tier 0{i + 1}
                  </span>
                  {pkg.popular && (
                    <span className="rounded-full bg-purple-600 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  {pkg.name}
                </h3>

                <div className="mt-4 border-b border-white/[0.06] pb-4">
                  <div className="font-mono text-3xl font-bold tracking-tight text-white">
                    {pkg.price}
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {pkg.frequency}
                  </span>
                </div>

                <p className="mt-4 text-xs font-normal leading-relaxed text-zinc-300 border-t border-white/[0.06] pt-3">
                  {pkg.bestFor}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[1.1px] text-zinc-500 block mb-2">
                    Key Deliverables
                  </span>
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.06] pt-4">
                <PosterButton
                  href="/contact"
                  variant={pkg.popular ? 'default' : 'outline'}
                  className="w-full justify-center"
                >
                  Select Plan &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
