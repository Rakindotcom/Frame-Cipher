'use client'

import React from 'react'
import { Check, Sparkles } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'International SEO Audit',
    price: '$325',
    period: '+',
    scope: 'Single detailed review',
    bestFor: 'Existing international or multi-region website',
    features: [
      'International SEO audit',
      'Market research',
      'Technical review',
      'Site structure review',
      'Hreflang checks',
      'Report and recommendations',
    ],
    note: 'A detailed review of your website’s current international setup.',
  },
  {
    name: 'Single-Market Expansion',
    price: '$650',
    period: '+',
    scope: 'One priority market',
    bestFor: 'Adding one new country or language market',
    features: [
      'Everything in the International SEO Audit',
      'Market-specific keyword research',
      'Country and language targeting',
      'Content localization',
      'Implementation support',
      'Reporting',
    ],
    note: 'A focused expansion plan for entering one new market.',
    highlight: true,
  },
  {
    name: 'Multi-Market SEO Setup',
    price: '$1,225',
    period: '+',
    scope: 'Multiple markets',
    bestFor: 'Launching or restructuring 2–4 markets',
    features: [
      'Everything in Single-Market Expansion',
      'Multi-market site architecture',
      'Hreflang implementation',
      'Country-level keyword research',
      'Tracking setup',
      'Ongoing optimization',
    ],
    note: 'Comprehensive international SEO setup across several priority markets.',
  },
  {
    name: 'Enterprise International SEO',
    price: 'Custom',
    period: '',
    scope: 'Custom scope',
    bestFor: '5+ markets, large sites, or complex migrations',
    features: [
      'Everything in Multi-Market SEO Setup',
      'Complex international migrations',
      'Custom technical projects',
      'Dedicated international SEO team',
      'A custom scope agreed with your team',
    ],
    note: 'Built for large, complex, or enterprise international operations.',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            International SEO Pricing in Bangladesh.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            International SEO pricing depends on the number of markets, languages, URLs, technical complexity, localization requirements, migration scope, and ongoing SEO workload.
          </p>
        </div>

        {/* 4 Pricing Tiers */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                plan.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Tier 0{index + 1}
                  </span>
                  {plan.highlight && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                      <Sparkles className="h-3 w-3" />
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {plan.name}
                </h3>

                <div className="mt-5 border-y border-white/[0.08] py-4">
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums whitespace-nowrap">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="font-mono text-xs text-zinc-400">
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-1 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-purple-400 block">
                    Best For
                  </span>
                  <p className="text-sm font-medium text-white">{plan.bestFor}</p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block mb-3">
                    Deliverables Included:
                  </span>
                  <ul className="space-y-2.5 text-xs text-zinc-300">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06]">
                <PosterButton
                  href="/contact"
                  variant={plan.highlight ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  Choose {plan.name} &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
