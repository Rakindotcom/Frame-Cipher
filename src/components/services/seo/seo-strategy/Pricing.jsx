'use client'

import React from 'react'
import { Check, Clock } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'Strategy Session',
    price: '৳25,000',
    scope: 'Single roadmap development, one strategy walkthrough session',
    delivery: '~2 weeks',
    highlight: false,
    features: [
      'Discovery & initial business assessment',
      'Written Strategy & Prioritization Documentation',
      'Single 30/60/90-day actionable roadmap',
      'Live Strategy Walkthrough Video Session',
      '2-week asynchronous follow-up Q&A',
    ],
  },
  {
    name: 'Audit-to-Roadmap',
    price: '৳45,000',
    scope: 'Full technical & content audit plus translated, sequenced execution plan',
    delivery: '~2–3 weeks',
    highlight: true,
    badge: 'Most Popular',
    features: [
      'Comprehensive Technical, Content & Backlink Audit',
      'Competitor SERP Share & Content Gap Analysis',
      'Impact vs. Effort Prioritization Matrix',
      'Sequenced 90-day Engineering & Content Roadmap',
      'Executive Strategy Walkthrough & Q&A Session',
      '30-day Post-Delivery Implementation Support',
    ],
  },
  {
    name: 'Fractional Advisory',
    price: '৳40,000',
    period: '/month',
    scope: 'Ongoing strategic guidance, quarterly reviews, team alignment',
    delivery: 'Monthly Cadence',
    highlight: false,
    features: [
      'Bi-weekly strategic direction & check-in calls',
      'Direct guidance for internal marketing & dev teams',
      'Quarterly in-depth roadmap calibration reviews',
      'Google algorithm update response & triage',
      'Executive performance & attribution reporting',
      'Ongoing Slack / asynchronous advisory channel',
    ],
  },
  {
    name: 'Team Enablement',
    price: 'Custom',
    scope: 'Custom training workshops, SOP documentation, workflow setup',
    delivery: 'Custom (2–6 wks)',
    highlight: false,
    features: [
      'Customized curriculum tailored to your industry',
      'Hands-on technical SEO & content optimization workshops',
      'Internal tool stack configuration (GSC, GA4, Screaming Frog)',
      'Custom Standard Operating Procedures (SOPs) & playbooks',
      'Post-training capability audit & follow-up reviews',
    ],
  },
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Transparent SEO Strategy Pricing.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 pt-2">
            Strategy and consulting pricing depends on your selected engagement model. A one-time project, ongoing fractional advisory, or custom team training each carry distinct scope and deliverable commitments.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
            Final pricing is confirmed after scoping internal team capacity, tech backlog depth, and roadmap complexity.
          </p>
        </div>

        {/* 4 Packages Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                pkg.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Package 0{idx + 1}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-xs whitespace-nowrap shrink-0">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-white">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums whitespace-nowrap">
                    {pkg.price}
                  </span>
                  {pkg.period && (
                    <span className="font-mono text-xs text-zinc-400 uppercase">
                      {pkg.period}
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-1.5 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                  <div className="font-sans text-xs text-zinc-300 leading-snug">
                    {pkg.scope}
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 pt-1 border-t border-white/[0.04]">
                    <Clock className="h-3 w-3 text-purple-600 shrink-0" />
                    <span>Delivery: {pkg.delivery}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06]">
                <PosterButton
                  href="/contact"
                  variant={pkg.highlight ? 'primary' : 'outline'}
                  className="w-full justify-center"
                >
                  Select Package &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
