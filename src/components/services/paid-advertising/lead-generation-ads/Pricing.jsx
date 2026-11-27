'use client'

import React from 'react'
import { Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Single Platform',
    tag: 'Focused Channel Testing',
    fee: '৳18,000',
    feeNote: 'per month + ad spend',
    adSpend: 'Recommended starting ad spend: ৳30,000+/mo',
    bestFor: 'Businesses testing lead generation on a single primary platform (e.g. Google Search or Meta Lead Ads).',
    included: [
      'Single-platform campaign strategy & account setup',
      'Lead destination strategy (landing page or native form)',
      'Basic qualification field & form planning',
      'Tracking pixel and conversion event configuration',
      'Basic CRM webhook connection or email routing',
      'Negative keyword and audience exclusion lists',
      'Weekly bid and ad copy optimization',
      'Monthly lead volume & CPL performance reporting',
    ],
    cta: 'Start Single Platform',
    popular: false,
  },
  {
    name: 'Multi-Platform',
    tag: 'Omnichannel Lead Capture',
    fee: '৳35,000',
    feeNote: 'per month + ad spend',
    adSpend: 'Recommended starting ad spend: ৳60,000+/mo',
    bestFor: 'Growing companies scaling qualified inquiries across multiple networks (e.g. Google Search + Meta or LinkedIn).',
    included: [
      'Everything in Single Platform',
      'Multi-channel strategy (Google + Meta + LinkedIn)',
      'Advanced multi-tier qualification form design',
      'Real-time automated CRM lead routing & notifications',
      'Server-side Conversion API (CAPI) implementation',
      'A/B testing of lead hooks, offers, and creative',
      'Cost Per Qualified Lead (CPQL) reporting',
      'Bi-weekly sales pipeline strategy reviews',
    ],
    cta: 'Start Multi-Platform',
    popular: true,
  },
  {
    name: 'CRM-Integrated Growth',
    tag: 'Full Pipeline & Offline Feedback',
    fee: '৳50,000',
    feeNote: 'per month + ad spend',
    adSpend: 'Recommended starting ad spend: ৳90,000+/mo',
    bestFor: 'Established B2B and high-ticket service companies requiring deep CRM automation, qualification, and closed-loop offline sales feedback.',
    included: [
      'Everything in Multi-Platform Plan',
      'Deep CRM integration (HubSpot, Salesforce, Zoho)',
      'Offline conversion feedback (Google Data Manager / Meta)',
      'Enhanced Conversions for Leads configuration',
      'Opportunity-stage tracking & sales feedback loop',
      'Automated sales rep round-robin lead distribution',
      'Customer Acquisition Cost (CAC) and revenue reporting',
      'Dedicated senior growth director & weekly reviews',
    ],
    cta: 'Start CRM Growth Plan',
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Lead Generation Ads Pricing.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Transparent, monthly retainer pricing based on platform count, CRM depth, qualification requirements, and reporting scope. Zero media spend markups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl border p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
                pkg.popular
                  ? 'border-purple-600/40 bg-[#141218] shadow-lg shadow-purple-600/5'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.14]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Package 0{idx + 1}
                  </span>
                  {pkg.popular && (
                    <span className="bg-purple-600 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl font-semibold tracking-tight text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="font-mono text-xs text-purple-400 mb-4">{pkg.tag}</p>

                <div className="mb-2">
                  <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                    {pkg.fee}
                  </span>
                  <span className="block font-mono text-xs text-zinc-400 mt-1">
                    {pkg.feeNote}
                  </span>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-black/40 px-3 py-1.5 font-mono text-[11px] text-purple-400 mb-4">
                  {pkg.adSpend}
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-black/30 p-3.5 mb-6 text-xs text-zinc-300 leading-relaxed font-normal">
                  <span className="font-semibold text-purple-400 block mb-0.5">Best For:</span>
                  {pkg.bestFor}
                </div>

                <div className="space-y-2.5 mb-8">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Key Deliverables:
                  </p>
                  {pkg.included.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <PosterButton
                href="/contact"
                variant={pkg.popular ? 'primary' : 'outline'}
                className="w-full justify-center"
              >
                {pkg.cta} &rarr;
              </PosterButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
