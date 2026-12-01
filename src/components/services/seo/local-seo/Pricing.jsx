'use client'

import React from 'react'
import { Check, Minus } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'Starter Local',
    price: '৳15,000',
    frequency: '/month',
    bestFor: 'Small local businesses',
    recommended: 'Single-location businesses',
    locations: '1 Location',
    features: [
      'Google Business Profile Optimization',
      'Local Keyword Research',
      'Basic Competitor Analysis',
      'Core Local Website SEO',
      '1–2 Service / Location Pages/mo',
      'Citation Cleanup & Basic Building',
      'Review Acquisition Strategy',
      'Local Schema Markup',
      'Google Maps Optimization',
      'Local Search Monitoring & Monthly Report',
    ],
    popular: false,
  },
  {
    name: 'Growth Local',
    price: '৳30,000',
    frequency: '/month',
    bestFor: 'Growing businesses in competitive sectors',
    recommended: 'Competitive local markets',
    locations: '1–3 Locations',
    features: [
      'Everything in Starter Local',
      'Advanced Competitor Analysis',
      'Full Local Website Optimization',
      '2–4 Service / Location Pages/mo',
      'Full Citation Building & Cleanup',
      'Geo-Grid Rank Tracking Scans',
      'Local Authority & Link Building',
      'Biweekly Strategy Consultation',
      'Call & Direction Intent Attribution',
    ],
    popular: true,
  },
  {
    name: 'Multi-Location',
    price: '৳50,000+',
    frequency: '/month',
    bestFor: 'Multi-branch & franchise enterprises',
    recommended: 'Brands with multiple branches',
    locations: '4+ Locations',
    features: [
      'Everything in Growth Local',
      'Multi-Location Scaled Architecture',
      'Custom Dedicated Location Pages/mo',
      'Advanced Geo-Grid Coverage Mapping',
      'Centralized Franchise Profile Governance',
      'Advanced Local Authority & Digital PR',
      'Ongoing Strategy & Dedicated Lead',
      'Custom SLA & Executive Dashboard',
    ],
    popular: false,
  },
]

const comparisonRows = [
  { feature: 'Target Locations', starter: '1', growth: '1–3', multi: '4+' },
  { feature: 'Google Business Profile Optimization', starter: true, growth: true, multi: true },
  { feature: 'Local Keyword Research', starter: true, growth: true, multi: true },
  { feature: 'Competitor Analysis', starter: 'Basic', growth: 'Advanced', multi: 'Advanced' },
  { feature: 'Local Website SEO', starter: 'Core pages', growth: 'Full local optimization', multi: 'Multi-location optimization' },
  { feature: 'Service / Location Pages', starter: '1–2/month', growth: '2–4/month', multi: 'Custom' },
  { feature: 'Citation Cleanup', starter: true, growth: true, multi: true },
  { feature: 'Citation Building', starter: 'Basic', growth: true, multi: true },
  { feature: 'Review Strategy', starter: true, growth: true, multi: true },
  { feature: 'Local Schema (JSON-LD)', starter: true, growth: true, multi: true },
  { feature: 'Google Maps Optimization', starter: true, growth: true, multi: true },
  { feature: 'Geo-Grid Tracking', starter: false, growth: true, multi: true },
  { feature: 'Local Authority / Link Building', starter: 'Basic', growth: true, multi: 'Advanced' },
  { feature: 'Local Search Monitoring', starter: true, growth: true, multi: true },
  { feature: 'Monthly Reporting', starter: true, growth: true, multi: true },
  { feature: 'Strategy & Consultation', starter: 'Monthly', growth: 'Biweekly', multi: 'Ongoing' },
]

export default function Pricing() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Local SEO Pricing in Bangladesh.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Local SEO pricing depends on your business model, number of locations, competition density, website condition, and amount of ongoing optimization required.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent ${
                plan.popular
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B]'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/20'
              }`}
            >
              <div>
                {plan.popular && (
                  <div className="absolute top-6 right-6 rounded-full bg-purple-600 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    Most Popular
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="font-heading text-2xl font-medium text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {plan.bestFor}
                  </p>
                </div>

                <div className="mt-6 pb-6 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-4xl font-bold text-white tabular-nums whitespace-nowrap">
                      {plan.price}
                    </span>
                    {plan.frequency && (
                      <span className="font-mono text-xs text-zinc-400">
                        {plan.frequency}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-mono text-xs text-purple-400">
                    Scope: {plan.locations} ({plan.recommended})
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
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

        {/* Detailed Feature Comparison Table - Modality G */}
        <div className="mt-16 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="p-6 sm:p-8 border-b border-white/[0.08]">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
              Deliverables Matrix
            </span>
            <h3 className="mt-2 font-heading text-xl sm:text-2xl font-medium text-white">
              Full Deliverables Comparison
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="border-b border-white/[0.08] bg-white/[0.02] font-mono text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="py-4 px-6 font-semibold">Service Deliverable</th>
                  <th className="py-4 px-6 font-semibold">Starter Local</th>
                  <th className="py-4 px-6 font-semibold text-purple-400">Growth Local</th>
                  <th className="py-4 px-6 font-semibold">Multi-Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                {comparisonRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="py-3.5 px-6 font-medium text-white">{row.feature}</td>
                    <td className="py-3.5 px-6">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? <Check className="h-4 w-4 text-emerald-400" /> : <Minus className="h-4 w-4 text-zinc-600" />
                      ) : (
                        <span className="text-zinc-300 font-mono text-xs">{row.starter}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 bg-purple-600/[0.03]">
                      {typeof row.growth === 'boolean' ? (
                        row.growth ? <Check className="h-4 w-4 text-emerald-400" /> : <Minus className="h-4 w-4 text-zinc-600" />
                      ) : (
                        <span className="text-purple-400 font-semibold font-mono text-xs">{row.growth}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-6">
                      {typeof row.multi === 'boolean' ? (
                        row.multi ? <Check className="h-4 w-4 text-emerald-400" /> : <Minus className="h-4 w-4 text-zinc-600" />
                      ) : (
                        <span className="text-zinc-300 font-mono text-xs">{row.multi}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
