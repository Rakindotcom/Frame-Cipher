'use client'

import React from 'react'
import { Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Technical SEO Audit',
    price: '৳20,000',
    frequency: 'Starting Price',
    scope: 'Technical diagnosis, prioritized recommendations, and written report',
    features: [
      'Full technical site diagnosis',
      'Prioritized recommendation report',
      'Crawl & indexation analysis',
      'Actionable developer roadmap',
    ],
    popular: false,
  },
  {
    name: 'Standard Technical Fix',
    price: '৳40,000',
    frequency: 'Starting Price',
    scope: 'Audit plus implementation for a small-to-medium website',
    features: [
      'Complete Technical SEO Audit',
      'Direct code & CMS implementation',
      'Redirects, canonicals & sitemaps',
      'Core Web Vitals optimizations',
    ],
    popular: true,
  },
  {
    name: 'Advanced Technical Overhaul',
    price: '৳80,000',
    frequency: 'Starting Price',
    scope: 'Complex architecture, large websites, and extensive technical cleanup',
    features: [
      'Full architectural restructure',
      'Large catalog crawl management',
      'JavaScript & SSR rendering fixes',
      'Migration & staging verification',
    ],
    popular: false,
  },
  {
    name: 'Ongoing Technical Monitoring',
    price: '৳15,000',
    frequency: 'per month',
    scope: 'Continuous monitoring, issue detection, regression checks, and reporting',
    features: [
      'Continuous crawl & index tracking',
      'Core Web Vitals SLA monitoring',
      'Automated regression alerts',
      'Monthly engineering report',
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro: Pure Unobstructed H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Technical SEO Pricing in Bangladesh
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Technical SEO pricing depends on website size, platform, technical condition, number of URLs, development requirements, and the complexity of the issues involved.
          </p>
        </div>

        {/* 4 Cards Grid (Modality B Nuxt Module Cards) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`group relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-[border-color,background-color] duration-200 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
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
                    <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-xs whitespace-nowrap shrink-0">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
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
                  <span className="font-mono text-[10px] uppercase tracking-[1.1px] text-zinc-500 block mb-2">
                    Key Deliverables
                  </span>
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06]">
                <PosterButton
                  href="/contact"
                  variant={pkg.popular ? 'primary' : 'outline'}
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
