'use client'

import React from 'react'
import { Check, Clock } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Starter',
    fee: '৳15,000',
    period: '/month',
    spend: '৳25,000+/month',
    bestFor: 'Businesses starting Google Ads with a focused campaign structure',
    included: [
      'Account audit & competitor review',
      'Campaign strategy & focused structure',
      'Keyword research & search intent analysis',
      'Campaign setup & initial launch',
      'Conversion tracking setup & validation',
      'Ad copy & responsive asset optimization',
      'Monthly performance analysis report',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    fee: '৳25,000',
    period: '/month',
    spend: '৳50,000+/month',
    bestFor: 'Established businesses running multiple campaigns & scaling leads',
    included: [
      'Everything in Starter tier',
      'Multi-campaign account management',
      'Campaign restructuring & controlled scaling',
      'Weekly search-term review & negative pruning',
      'Target CPA & automated bid optimization',
      'Landing page alignment & CRO recommendations',
      'Bi-weekly performance reporting & roadmap',
    ],
    popular: true,
  },
  {
    name: 'Ecommerce',
    fee: '৳40,000',
    period: '/month',
    spend: '৳80,000+/month',
    bestFor: 'Ecommerce brands using Shopping, Search, and Performance Max',
    included: [
      'Everything in Growth tier',
      'Shopping & Performance Max management',
      'Merchant Center & product feed optimization',
      'Conversion-value & Target ROAS tracking',
      'Product margin segmentation & budget pacing',
      'Creative & asset group coordination',
      'Weekly performance reporting & slack sync',
    ],
    popular: false,
  },
  {
    name: 'Enterprise',
    fee: 'Custom',
    period: ' quote',
    spend: 'Custom ad spend',
    bestFor: 'Large, complex, or multi-market Google Ads accounts',
    included: [
      'Everything in Ecommerce tier',
      'Dedicated multi-disciplinary management team',
      'Multi-market international campaign structure',
      'Custom conversion & CRM offline imports (OCI)',
      'Landing page engineering & CRO support',
      'Executive dashboard & real-time spend visibility',
      'Priority direct communication & approval SLA',
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Google Ads Management Pricing.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Google Ads management pricing depends on campaign complexity, the number of campaign types involved, tracking requirements, ecommerce requirements, market coverage, and monthly ad spend.
          </p>
        </div>

        {/* Modality 5 Symmetrical Pricing Grid (4 Tiers) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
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
                  <span className="font-mono text-xs text-zinc-400">{pkg.period}</span>
                </div>

                {/* Recommended Ad Spend Box */}
                <div className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                    <span className="font-medium text-white">{pkg.spend}</span>
                  </div>
                </div>

                {/* Inclusions */}
                <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-6 flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block font-semibold">
                    Included Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {pkg.included.map((inc, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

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
