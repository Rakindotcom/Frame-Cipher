'use client'

import React from 'react'
import PosterButton from '../../home/PosterButton'
import { Check, Clock, Users } from 'lucide-react'

const packages = [
  {
    name: 'Essential',
    price: '৳20,000',
    priceNote: '/ month',
    covered: '2 platforms, standard posting frequency, basic community management',
    bestFor: 'Small businesses starting out',
    features: [
      '2 platforms covered',
      'Standard posting frequency',
      'Basic community management',
      'Monthly performance reporting',
      'Client review and approval before publishing',
    ],
  },
  {
    name: 'Growth',
    price: '৳35,000',
    priceNote: '/ month',
    covered: 'Up to 4 platforms, increased content frequency, active community management',
    bestFor: 'Growing businesses building a stronger presence',
    features: [
      'Up to 4 platforms covered',
      'Increased content frequency',
      'Active community management & DM triage',
      'Reels & short-form video concepts',
      'Regular performance review & strategy adjustments',
    ],
    popular: true,
  },
  {
    name: 'Full Presence',
    price: '৳55,000',
    priceNote: '/ month',
    covered: 'Up to 5 platforms, original content production, dedicated community management',
    bestFor: 'Businesses seeking comprehensive social management',
    features: [
      'Up to 5 platforms covered',
      'Original content production & graphic design',
      'Dedicated community management & social customer care',
      'Reels, TikToks, and Shorts video production',
      'In-depth monthly analytics & optimization insights',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    priceNote: 'Scoped per engagement',
    covered: 'Multi-brand or multi-market management with dedicated team allocation',
    bestFor: 'Larger or multi-location businesses',
    features: [
      'Multi-brand or multi-market management',
      'Dedicated team & production studio allocation',
      'Custom publishing schedules across global timezones',
      'Social listening & priority reputation management',
      'Bespoke SLAs & executive personal brand support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Social Media Management Pricing in Bangladesh.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Social media management pricing depends on the number of platforms, content volume, creative requirements, community management scope, and reporting needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={`relative overflow-hidden flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-colors duration-200 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                pkg.popular
                  ? 'border-purple-600/50 bg-[#18181B]'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 tabular-nums">
                    Package 0{index + 1}
                  </span>
                  {pkg.popular && (
                    <span className="bg-purple-600 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white font-semibold">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                  {pkg.name}
                </h3>

                <div className="my-5 border-y border-white/[0.06] py-4">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Starting Investment
                  </span>
                  <div className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums mt-1 whitespace-nowrap">
                    {pkg.price}
                  </div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mt-1">
                    {pkg.priceNote}
                  </span>
                </div>

                {/* Flat Scope & Audience Summary (Zero box-in-box) */}
                <div className="space-y-2.5 pb-5">
                  <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-snug">{pkg.covered}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                    <Users className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-snug">{pkg.bestFor}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 border-t border-white/[0.06] pt-5 text-xs text-zinc-300">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-white/[0.06]">
                <PosterButton
                  href="/contact"
                  variant={pkg.popular ? 'primary' : 'outline'}
                  className="w-full justify-center whitespace-nowrap"
                >
                  Choose {pkg.name} &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
