'use client'

import React from 'react'
import { Check, Users } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const includedStandard = [
  'Offer and audience research',
  'Proof-point review',
  'Objection mapping',
  'Sales argument structure',
  'Format-specific copywriting',
  'One agreed revision round',
  'Claim and urgency review',
]

const packages = [
  {
    name: 'Sales Page / Long-Form Copy',
    price: '৳15,000/page',
    bestFor: 'Dedicated sales pages and major offers',
    badge: 'Most Popular',
    scope: 'Research, persuasion structure, full copy, one revision round',
    features: [
      'Offer, audience & buyer objection research',
      'Full long-form sales argument & copy',
      'Verified proof & testimonial placement',
      'Headline, hook & stage-matched CTA options',
      '1 agreed revision round included',
    ],
    highlight: true,
    ctaText: 'Select Sales Page Copy',
  },
  {
    name: 'Proposal / Pitch Deck Copy',
    price: '৳12,000/document',
    bestFor: 'B2B proposals and sales presentations',
    scope: 'Structure, narrative, full copy, one revision round',
    features: [
      'Executive summary & commercial narrative',
      'Problem, solution & differentiation slides',
      'Scope, proof & objection-response framing',
      'Tailored for B2B buying committees',
      '1 agreed revision round included',
    ],
    highlight: false,
    ctaText: 'Select Proposal / Deck Copy',
  },
  {
    name: 'VSL / Sales Script',
    price: '৳10,000/script',
    bestFor: 'Video-based sales funnels',
    scope: 'Spoken script, persuasion structure, pacing and visual notes',
    features: [
      'Spoken-rhythm opening hooks & transitions',
      'Problem, proof & objection script segments',
      'Visual & on-screen direction notes',
      'Clear spoken CTA & next-step scripting',
      'Ready for studio or in-house production',
    ],
    highlight: false,
    ctaText: 'Select VSL / Sales Script',
  },
  {
    name: 'Other Sales Collateral',
    price: 'Custom Quote',
    bestFor: 'One-pagers, brochures, sales enablement and other materials',
    scope: 'Scope based on format and volume',
    features: [
      'Sales decks, battlecards & talking points',
      'Direct-response letters & offer sheets',
      'Follow-up & sales enablement libraries',
      'Multi-asset B2B & consumer campaigns',
      'Custom scoping & delivery schedule',
    ],
    highlight: false,
    ctaText: 'Request a Custom Quote',
  },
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
            Sales Copywriting Pricing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Pricing depends on the format, offer complexity, research depth, proof available, and amount of copy required.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            Final pricing is confirmed after the scope, format, research requirements, and delivery schedule are agreed.
          </p>
        </div>

        {/* Included in Standard Projects */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
          <h3 className="font-heading text-lg font-medium tracking-tight text-white">
            Included in Standard Projects
          </h3>
          <ul className="mt-4 grid gap-y-2.5 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {includedStandard.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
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

        {/* Canonical 4-Column Package Cards Grid (No Comparison Table) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                pkg.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums">
                    Option 0{idx + 1}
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
                    <span>Best for: {pkg.bestFor}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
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
