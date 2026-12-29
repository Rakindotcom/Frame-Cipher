'use client'

import { Check, Layers } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const includedItems = [
  'Email strategy',
  'Subject lines',
  'Preview text',
  'Body copy',
  'CTA development',
  'Sequence planning where applicable',
  'One agreed revision round',
  'Platform-ready delivery',
]

const plans = [
  {
    name: 'Single Campaign',
    price: '৳6,000',
    period: 'starting',
    bestFor: 'One-time campaigns',
    popular: false,
    features: [
      'One promotional or announcement email',
      'Subject line',
      'Preview text',
      'CTA',
      'One revision round',
    ],
  },
  {
    name: 'Welcome Sequence',
    price: '৳15,000',
    period: 'starting',
    bestFor: 'New subscriber or customer onboarding',
    popular: true,
    features: [
      '3–5 emails',
      'Sequence strategy',
      'Subject lines',
      'Preview text',
      'One revision round',
    ],
  },
  {
    name: 'Nurture Sequence',
    price: '৳20,000',
    period: 'starting',
    bestFor: 'Lead nurture and lifecycle communication',
    popular: false,
    features: [
      '5–8 emails',
      'Sequence strategy',
      'Subject lines',
      'CTAs',
      'One revision round',
    ],
  },
  {
    name: 'Ongoing Email Support',
    price: '৳25,000',
    period: '/month',
    bestFor: 'Businesses running an active email program',
    popular: false,
    features: [
      'Multiple agreed campaigns or sequences',
      'Copy variants',
      'Ongoing refinement',
    ],
  },
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Email Copywriting Pricing
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Pricing depends on the number of emails, sequence length, research
            requirements, campaign complexity, and revision scope. Testing setup, email
            platform management, automation implementation, design, deliverability
            management, list management, and other operational services are scoped
            separately unless specifically included in the project. Final pricing is
            confirmed after the scope and required deliverables are agreed.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <Layers className="h-6 w-6 text-purple-600 shrink-0" />
                <h3 className="text-lg font-medium tracking-tight text-white">
                  Included in Standard Projects
                </h3>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                STANDARD SCOPE
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {includedItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex h-full flex-col rounded-2xl border p-7 transition-colors duration-200 ${
                  plan.popular
                    ? 'border-purple-600/50 bg-[#141418] hover:border-purple-500/70'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-lg font-medium tracking-tight text-white">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="rounded-full border border-purple-500/30 bg-purple-600/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-purple-300">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mb-2 flex items-baseline gap-1.5">
                  <span className="text-3xl font-medium tracking-tight text-white tabular-nums">
                    {plan.price}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {plan.period}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-zinc-400 mb-6">
                  Best for: {plan.bestFor}
                </p>

                <ul className="space-y-2.5 mb-7 flex-1 border-t border-white/[0.06] pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <PosterButton
                  href="/contact"
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  Request a Custom Quote
                </PosterButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
