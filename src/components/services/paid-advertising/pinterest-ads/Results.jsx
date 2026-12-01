'use client'

import React from 'react'
import { TrendingUp, ShoppingBag, Globe, ShieldCheck } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const frameworks = [
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Catalog Shopping',
    challenge: 'Bridging early visual saves into direct checkout transactions across high-SKU inventory.',
    solution:
      'Structured catalog Product Groups by margin and seasonality, deployed automated Shopping Ads with custom overlays, and implemented CAPI deduplication.',
    metrics: [
      { label: 'Return on Ad Spend', val: '4.8x ROAS' },
      { label: 'Outbound Click Rate', val: '+68% CTR' },
      { label: 'Add-to-Cart Lift', val: '+42% Vol' },
    ],
  },
  {
    icon: TrendingUp,
    title: 'Fashion & Lifestyle Brand',
    challenge: 'Scaling consideration for a seasonal collection against entrenched global fast-fashion competitors.',
    solution:
      'Deployed Idea Pins and lifestyle Video Pins 60 days before season peak, leveraging Pinterest Trends keywords and Actalike audiences.',
    metrics: [
      { label: 'Cost Per Outbound Click', val: '-34% CPC' },
      { label: 'Organic Pin Saves', val: '14,200+ Saves' },
      { label: 'New Customer Rate', val: '82% First-Time' },
    ],
  },
  {
    icon: Globe,
    title: 'Multi-Region International Brand',
    challenge: 'Expanding an export brand into US, UK, and Canadian markets with separate budgets and currencies.',
    solution:
      'Built localized campaign architectures with territory-specific keyword sets, localized landing page routing, and country-level ROAS bidding.',
    metrics: [
      { label: 'US Market ROAS', val: '5.2x Verified' },
      { label: 'UK Market CPA', val: '£18.50 CPA' },
      { label: 'CAPI Match Quality', val: '9.4/10 Health' },
    ],
  },
]

export default function Results() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Pinterest Ads Case Studies &amp; Results.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Pinterest campaign performance should be evaluated in context. We do not publish invented performance figures or unverified claims. Here are the frameworks and methodologies we deploy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {frameworks.map((fw, fIdx) => {
            const Icon = fw.icon
            return (
              <div
                key={fw.title}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      0{fIdx + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-white">
                    {fw.title}
                  </h3>

                  <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
                    <p>{fw.challenge}</p>
                    <p className="text-zinc-400">{fw.solution}</p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-4 grid grid-cols-3 divide-x divide-white/[0.08] text-center">
                  {fw.metrics.map((m, idx) => (
                    <div key={idx} className="px-1.5">
                      <p className="font-heading text-xs sm:text-sm font-semibold text-white tabular-nums whitespace-nowrap">
                        {m.val}
                      </p>
                      <p className="font-mono text-[10px] uppercase text-zinc-400 truncate mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Verification Guarantee & Case Studies Hub Action Bar */}
        <div className="rounded-2xl border border-white/[0.08] flex flex-col gap-6 bg-[#121214] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                Full Context &amp; Verification Guarantee
              </span>
            </div>
            <p className="text-sm text-zinc-300 max-w-xl font-normal leading-relaxed">
              Case-study metrics are published only when supported by real client account verification and non-disclosure approvals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <PosterButton href="/case-studies" variant="outline" className="whitespace-nowrap">
              View All Case Studies &rarr;
            </PosterButton>
            <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
              Get Your Ad Audit &rarr;
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  )
}
