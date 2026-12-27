'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const packages = [
  {
    name: 'Essential Instagram Management',
    price: '৳15,000/month',
    bestFor: 'Small businesses building a structured Instagram presence',
    scope: '3 content pieces/week including Reels, content planning, scheduling, and basic community management',
    features: [
      '3 content pieces/week including Reels',
      'Instagram content strategy & calendar',
      'Content creation & scheduling',
      'Basic community management',
      'Performance reporting & ongoing refinement',
    ],
    highlight: false,
    ctaText: 'Select Essential Plan',
  },
  {
    name: 'Growth Instagram Management',
    price: '৳25,000/month',
    bestFor: 'Businesses building a stronger content and engagement system',
    badge: 'Most Popular',
    scope: '5–6 content pieces/week, Reels, active comment and DM management, reporting, and optimization',
    features: [
      '5–6 content pieces/week including Reels',
      'Instagram content strategy & calendar',
      'Active comment and DM management',
      'Publishing or scheduling',
      'Performance reporting & optimization',
    ],
    highlight: true,
    ctaText: 'Select Growth Plan',
  },
  {
    name: 'Video-Intensive Instagram Management',
    price: '৳40,000+/month',
    bestFor: 'Brands with a strong short-form video focus',
    scope: 'Reels-led content, expanded video production, community management, reporting, and ongoing optimization',
    features: [
      'Reels-led content & expanded video production',
      'Instagram content strategy & calendar',
      'Community management according to plan',
      'Publishing or scheduling',
      'Performance reporting & ongoing optimization',
    ],
    highlight: false,
    ctaText: 'Select Video-Intensive',
  },
  {
    name: 'Enterprise Instagram Management',
    price: 'Custom Quote',
    bestFor: 'Larger brands and multi-market businesses',
    scope: 'Multi-account, multi-market, advanced content operations, and custom management scope',
    features: [
      'Multi-account & multi-market management',
      'Advanced content & Reels operations',
      'Creator & UGC coordination',
      'Custom community & approval workflows',
      'Tailored performance reporting & strategy',
    ],
    highlight: false,
    ctaText: 'Request a Custom Quote',
  },
]

const includedEveryTier = [
  'Instagram content strategy',
  'Content calendar',
  'Content creation',
  'Publishing or scheduling',
  'Community management according to plan',
  'Performance reporting',
  'Ongoing strategy refinement',
]

const pricingFactors = [
  'Number of content pieces',
  'Reel volume',
  'Video production requirements',
  'Source footage availability',
  'Photography or shooting requirements',
  'Graphic design requirements',
  'Community volume',
  'Number of Instagram accounts',
  'Target markets',
  'Creator or UGC requirements',
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Instagram Management Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Instagram management pricing depends on content volume, Reels production requirements, community-management coverage, account complexity, production needs, and the amount of strategy and creative work required.
          </p>
        </div>

        {/* Scope & Pricing Factors Summary (Above Cards so Section Terminates Cleanly at Grid) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
            <h3 className="font-heading text-lg font-medium tracking-tight text-white">
              Included at every applicable tier:
            </h3>
            <ul className="mt-4 grid gap-y-2.5 gap-x-6 sm:grid-cols-2">
              {includedEveryTier.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                >
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
            <h3 className="font-heading text-lg font-medium tracking-tight text-white">
              Final pricing may vary based on:
            </h3>
            <ul className="mt-4 grid gap-y-2.5 gap-x-6 sm:grid-cols-2">
              {pricingFactors.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                >
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Canonical 4-Column Package Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                pkg.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums">
                    Package 0{idx + 1}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                    {pkg.price}
                  </span>
                </div>

                <div className="mt-4 space-y-2 rounded-xl border border-white/[0.04] bg-white/[0.03] p-3">
                  <p className="text-xs font-normal leading-snug text-zinc-300">
                    {pkg.scope}
                  </p>
                  <div className="flex items-start gap-1.5 border-t border-white/[0.04] pt-2 font-mono text-[11px] text-zinc-300">
                    <Users className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pkg.bestFor}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs font-normal text-zinc-200"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/[0.06] pt-5">
                <PosterButton
                  href="/contact"
                  variant={pkg.highlight ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  {pkg.ctaText}
                </PosterButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
