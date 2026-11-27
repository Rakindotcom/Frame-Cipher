'use client'

import React from 'react'
import PosterButton from '../../../home/PosterButton'
import { Check } from 'lucide-react'

const packages = [
  {
    name: 'Standard',
    tag: 'Sponsored Products Focus',
    fee: '৳25,000',
    feeNote: 'per month + ad spend',
    bestFor: 'Focused product catalogs (up to 10 active ASINs) running primarily Sponsored Products and keyword targeting.',
    included: [
      'Campaign architecture and portfolio structure',
      'Keyword and product-targeting strategy',
      'Weekly search-term harvesting routines',
      'Negative keyword and ASIN sculpting',
      'Dynamic bid and budget optimization',
      'Monthly ACOS and TACOS executive reporting',
      'Listing health & Buy Box loss monitoring',
      'Ongoing performance tracking & strategy',
    ],
    cta: 'Start Standard Plan',
    popular: false,
  },
  {
    name: 'Full Account',
    tag: 'Sponsored Products + Brands + Display',
    fee: '৳40,000',
    feeNote: 'per month + ad spend',
    bestFor: 'Growing brands needing Sponsored Products, Sponsored Brands, Video Ads, Display Ads, and Storefront coordination.',
    included: [
      'Everything in the Standard Plan',
      'Sponsored Brands headline banners management',
      'Sponsored Brands Video campaign creation & testing',
      'Display Ads (retargeting & competitor conquesting)',
      'Amazon Brand Store layout & conversion alignment',
      'Multi-marketplace structure coordination',
      'Amazon Attribution setup for external traffic',
      'Bi-weekly performance reviews and strategy calls',
    ],
    cta: 'Start Full Account Plan',
    popular: true,
  },
  {
    name: 'DSP Add-On',
    tag: 'Enterprise Programmatic DSP',
    fee: 'Custom',
    feeNote: 'assessed per catalog scope',
    bestFor: 'Established brands with large catalogs seeking programmatic display, audio, and connected TV advertising at scale.',
    included: [
      'Everything in Full Account Plan',
      'Amazon DSP account access & campaign configuration',
      'Amazon exclusive 1st-party audience segmentation',
      'Off-Amazon programmatic display & video retargeting',
      'Connected TV (Prime Video, Freevee, Twitch) ads',
      'Cross-device attribution and incremental reach reports',
      'Custom creative production & frequency capping',
      'Dedicated senior programmatic advertising director',
    ],
    cta: 'Request DSP Custom Quote',
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Amazon Ads Management Pricing.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Transparent, monthly retainer pricing based on active ASIN count, ad format scope, marketplace volume, and reporting requirements. No media spend markups or hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl border p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
                pkg.popular
                  ? 'border-purple-600/60 bg-[#18181B]'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.14] hover:bg-[#18181B]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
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

                <div className="mb-4">
                  <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                    {pkg.fee}
                  </span>
                  <span className="block font-mono text-xs text-zinc-400 mt-1">
                    {pkg.feeNote}
                  </span>
                </div>

                <div className="rounded-xl border border-white/[0.04] bg-white/[0.03] p-3.5 mb-6 text-xs text-zinc-300 leading-relaxed font-normal">
                  <span className="font-semibold text-purple-600 block mb-0.5">Best For:</span>
                  {pkg.bestFor}
                </div>

                <div className="space-y-2.5 mb-8">
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    What&apos;s Included:
                  </p>
                  {pkg.included.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <PosterButton
                  href="/contact"
                  variant={pkg.popular ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  {pkg.cta} &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
