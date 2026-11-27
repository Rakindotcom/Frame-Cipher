'use client'

import React from 'react'
import { Check, Clock } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const packages = [
  {
    name: 'Starter',
    fee: '৳20,000',
    cycle: '/month',
    spend: '৳30,000+/month',
    bestFor: 'Businesses testing paid advertising for the first time',
    features: [
      'Paid media strategy & platform selection',
      'Campaign setup & account management',
      'Audience & targeting configuration',
      'Conversion tracking setup & validation',
      'Creative coordination',
      'Monthly performance reporting',
    ],
  },
  {
    name: 'Growth',
    popular: true,
    fee: '৳35,000',
    cycle: '/month',
    spend: '৳60,000+/month',
    bestFor: 'Businesses scaling an already validated campaign',
    features: [
      'Multi-platform media planning',
      'Campaign setup & account management',
      'Audience refinement & remarketing',
      'Conversion tracking & attribution',
      'Creative testing & variations',
      'Landing page alignment review',
      'Bi-weekly performance reporting',
    ],
  },
  {
    name: 'Ecommerce / Multi-Platform',
    fee: '৳55,000',
    cycle: '/month',
    spend: '৳100,000+/month',
    bestFor: 'Ecommerce businesses running multiple paid channels',
    features: [
      'Multi-channel media planning (Google, Meta, Amazon, more)',
      'Campaign management across platforms',
      'Catalog / product feed coordination',
      'Conversion tracking & attribution',
      'Creative coordination & testing',
      'Landing page & checkout flow alignment',
      'Remarketing & retargeting campaigns',
      'Weekly performance reporting',
    ],
  },
  {
    name: 'Enterprise',
    fee: 'Custom Quote',
    cycle: '',
    spend: 'Custom ad spend',
    bestFor: 'Large budgets, multi-platform or multi-market campaigns',
    features: [
      'Dedicated campaign management team',
      'Multi-market / multi-platform campaign structure',
      'Custom conversion & attribution setup',
      'Full creative & testing program',
      'Landing page & conversion optimization support',
      'Executive reporting & budget visibility',
      'Priority communication & approval workflow',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Paid Advertising Pricing.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Paid advertising costs have two separate components:
            <br />
            <strong>1. Framecipher management fee:</strong> strategy, setup, management, optimization, and reporting.
            <br />
            <strong>2. Advertising spend:</strong> the budget paid directly to the advertising platform.
            <br />
            Keeping them separate gives you clearer control over what you are paying for media and what you are paying for management.
          </p>
        </div>

        {/* 4 Pricing Cards (Modality 5 Clean Standard) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`group relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                pkg.popular
                  ? 'border-purple-600/50 bg-[#141417] shadow-xl shadow-purple-950/20 ring-1 ring-purple-600/30'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#151518]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Package 0{idx + 1}
                  </span>
                  {pkg.popular && (
                    <span className="bg-purple-600 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-white">
                  {pkg.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-400 min-h-[32px]">
                  {pkg.bestFor}
                </p>

                {/* Price Display */}
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                    {pkg.fee}
                  </span>
                  {pkg.cycle && (
                    <span className="font-mono text-xs text-zinc-400">
                      {pkg.cycle}
                    </span>
                  )}
                </div>

                {/* Scope / Minimum Spend Callout */}
                <div className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                    <span className="font-medium text-white">{pkg.spend}</span>
                  </div>
                </div>

                {/* Feature Checklist */}
                <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-6 flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block font-semibold">
                    Included Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Action */}
              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <PosterButton
                  href="/contact"
                  variant={pkg.popular ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  Select {pkg.name}
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
