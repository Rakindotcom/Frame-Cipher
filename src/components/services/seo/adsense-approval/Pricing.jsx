'use client'

import React from 'react'
import { Check, Clock } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'AdSense Readiness Audit',
    price: '৳8,000',
    scope: 'A defined preparation base: understand exactly where the site stands before submission.',
    delivery: '~3–5 business days',
    highlight: false,
    features: [
      'Website assessment against relevant AdSense requirements',
      'Content quality and originality review',
      'Policy and restricted-content compliance check',
      'Site structure and navigation review',
      'Trust and transparency page review',
      'Technical access and eligibility check',
      'Written findings with prioritized recommendations',
    ],
  },
  {
    name: 'Standard Preparation',
    price: '৳20,000',
    scope: 'Covers the assessment plus the day-to-day fixes that most commonly block approval.',
    delivery: '~1–2 weeks',
    highlight: true,
    badge: 'Most Popular',
    features: [
      'Everything in AdSense Readiness Audit',
      'Core content quality improvements',
      'Trust and transparency page fixes',
      'Navigation and internal linking corrections',
      'Broken link and unfinished section cleanup',
      'Policy compliance fixes',
      'Pre-application check before submission',
    ],
  },
  {
    name: 'Comprehensive Preparation',
    price: '৳35,000',
    scope: 'Built for sites with several problem areas needing coordinated content, structural, and technical work.',
    delivery: '~2–3 weeks',
    highlight: false,
    features: [
      'Everything in Standard Preparation',
      'Deeper content rewriting and topical strengthening',
      'Full policy and restricted-content remediation',
      'Advanced site structure and URL improvements',
      'Technical setup and AdSense connection readiness',
      'Policy-readiness re-review after remediation',
      'Pre-submission review and sign-off',
    ],
  },
  {
    name: 'Re-Application Support',
    price: '৳15,000',
    scope: 'Focused on reapplying with genuine fixes instead of resending the same rejected application.',
    delivery: '~1–2 weeks',
    highlight: false,
    features: [
      'Rejection notice and account history review',
      'Site condition diagnosis against the rejection reason',
      'Targeted remediation of the flagged issues',
      'Prioritized fix roadmap',
      'Pre-submission review before reapplying',
      'Step-by-step re-application guidance',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Google AdSense Approval Pricing &amp; Timeline.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 pt-2">
            Pricing depends on your website&apos;s current condition, the amount of remediation required, and whether this is a first application or a re-application after rejection.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
            Final pricing is confirmed after examining your content catalog, site history, and previous rejection feedback.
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
