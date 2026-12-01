'use client'

import React from 'react'
import { Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'Foundation',
    price: '৳25,000',
    frequency: '/month',
    bestFor: 'Small businesses building their first structured off-page campaign',
    covered: 'Backlink audit, foundational citations, targeted prospecting, and initial outreach.',
    features: [
      'Comprehensive backlink audit & baseline',
      'Local & foundational directory citations',
      'Targeted prospect research & vetting',
      'Initial manual outreach placements',
      'Monthly backlink performance reporting',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    price: '৳50,000',
    frequency: '/month',
    bestFor: 'Businesses building stronger authority in competitive markets',
    covered: 'Competitor gap analysis, targeted editorial outreach, guest content, reclamation, and ongoing reporting.',
    features: [
      'Everything in Foundation plan',
      'Competitor link gap analysis & tracking',
      'Personalized editorial outreach pitches',
      'Guest content creation & placement',
      'Broken link building & reclamation',
      'Ongoing backlink health monitoring',
    ],
    popular: true,
  },
  {
    name: 'Authority',
    price: '৳90,000',
    frequency: '/month',
    bestFor: 'Competitive industries requiring a deeper outreach program',
    covered: 'Digital PR, content-based outreach, stronger publisher campaigns, and broader authority-building work.',
    features: [
      'Everything in Growth plan',
      'Digital PR & linkable asset promotion',
      'High-tier publisher editorial pitching',
      'Original research & survey outreach',
      'Unlinked brand mention reclamation',
      'Algorithmic link risk review & disavow',
    ],
    popular: false,
  },
  {
    name: 'Custom Campaign',
    price: 'Custom Quote',
    frequency: '',
    bestFor: 'Larger websites and international expansion',
    covered: 'Large-scale outreach, dedicated content development, multi-market campaigns, or complex requirements.',
    features: [
      'Everything in Authority plan',
      'Multi-country international outreach (US/UK/CA/AU)',
      'Dedicated content & asset creation team',
      'Enterprise publisher relationship management',
      'Custom SLA & executive weekly reporting',
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Header - Pure Unobstructed Heading */}
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Link Building Pricing in Bangladesh.
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Link building pricing depends on campaign scope, target market, publisher quality criteria, content requirements, and the amount of outreach involved.
          </p>
        </div>

        {/* Pricing Cards Grid - 4 Tiers */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                plan.popular
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B]'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
              }`}
            >
              <div>
                {plan.popular && (
                  <div className="absolute -top-3 left-6 rounded-full bg-purple-600 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    Most Popular
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="font-heading text-xl font-medium text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-zinc-400 min-h-[36px]">
                    {plan.bestFor}
                  </p>
                </div>

                <div className="mt-5 pb-5 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-white tabular-nums whitespace-nowrap">
                      {plan.price}
                    </span>
                    {plan.frequency && (
                      <span className="font-mono text-xs text-zinc-400">
                        {plan.frequency}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                    <span className="text-purple-400 font-semibold">Scope: </span>
                    {plan.covered}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08]">
                <PosterButton
                  href="/contact"
                  variant={plan.popular ? 'primary' : 'outline'}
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
