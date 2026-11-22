'use client'

import React from 'react'
import { Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Single Page Optimization',
    price: '৳8,000',
    frequency: 'Starting Price',
    scope:
      'One page with search-intent, content, metadata, structure, and internal-link recommendations',
    features: [
      'Search intent & competitor analysis',
      'Content depth & structure rewrite',
      'Metadata & heading optimization',
      'Contextual internal linking',
      'Turnaround in ~3–5 business days',
    ],
    popular: false,
  },
  {
    name: 'Standard Site — Up to 10 Pages',
    price: '৳35,000',
    frequency: 'Starting Price',
    scope:
      'Multiple-page content, metadata, structure, keyword mapping, and internal-link optimization',
    features: [
      'Comprehensive keyword-to-page mapping',
      'Content & structure for up to 10 key URLs',
      'Heading hierarchy & metadata suites',
      'Cross-page internal link architecture',
      'Turnaround in ~2–3 weeks',
    ],
    popular: true,
  },
  {
    name: 'Large Site — 10–30 Pages',
    price: '৳75,000',
    frequency: 'Starting Price',
    scope:
      'Larger content optimization project with extensive page analysis, mapping, and internal-link work',
    features: [
      'Keyword cannibalization elimination',
      'Deep semantic & entity optimization',
      'Full catalog or service cluster rewrite',
      'Conversion-focused UX improvements',
      'Turnaround in ~4–6 weeks',
    ],
    popular: false,
  },
  {
    name: 'Ongoing On-Page Optimization',
    price: '৳20,000',
    frequency: 'per month',
    scope:
      'Continuous content updates, performance review, competitor monitoring, and optimization recommendations',
    features: [
      'Monthly search performance audits',
      'Content freshness updates & gap closing',
      'Competitor ranking change monitoring',
      'Ongoing internal link expansion',
      'Monthly progress & telemetry reporting',
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro */}
        <div className="mb-12 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-tight">
            On-Page SEO Pricing in Bangladesh.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            On-page SEO pricing depends on the number of pages, existing content quality, research requirements, content-writing needs, internal-linking scope, and level of implementation required.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                pkg.popular
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B]'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    Tier 0{idx + 1}
                  </span>
                  {pkg.popular && (
                    <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-heading text-xl font-medium tracking-tight text-white">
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

                <p className="mt-4 text-sm text-zinc-300 font-normal leading-relaxed">
                  {pkg.scope}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06]">
                <PosterButton href="/contact" variant={pkg.popular ? 'primary' : 'outline'}>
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
