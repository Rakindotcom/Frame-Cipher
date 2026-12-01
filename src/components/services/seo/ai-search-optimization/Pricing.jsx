'use client'

import React from 'react'
import { Check, Clock } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'AI Visibility Audit',
    price: '৳20,000+',
    scope: 'A defined starting point for understanding where your brand currently stands in AI models.',
    delivery: '~1 week',
    highlight: false,
    features: [
      'Visibility baseline across major AI search engines',
      'Prompt and query research analysis',
      'Brand and competitor mention benchmarking',
      'Citation source and authority review',
      'Prioritized technical & content recommendations',
      'Actionable next-steps roadmap',
    ],
  },
  {
    name: 'Standard AEO/GEO Package',
    price: '৳50,000+',
    scope: 'Focuses on getting priority answers and pages into a retrieval-ready state for AI.',
    delivery: '~3–4 weeks',
    highlight: true,
    badge: 'Most Popular',
    features: [
      'Everything in AI Visibility Audit',
      'Content restructuring for priority commercial pages',
      'Answer-ready content architecture and direct responses',
      'Entity strengthening & schema markup modeling',
      'Prompt-level testing & validation',
      'FAQ and direct-answer optimization',
    ],
  },
  {
    name: 'Comprehensive AI Visibility Build',
    price: '৳90,000+',
    scope: 'Designed for businesses building a complete, authoritative AI-search presence.',
    delivery: '~6–8 weeks',
    highlight: false,
    features: [
      'Everything in Standard AEO/GEO Package',
      'Topical authority and comprehensive coverage strategy',
      'Advanced entity and knowledge graph work',
      'Third-party source and authority PR strategy',
      'Technical SEO for AI crawler accessibility',
      'Source-citation and digital footprint expansion',
    ],
  },
  {
    name: 'Ongoing AI Monitoring',
    price: '৳20,000',
    period: '/month',
    scope: 'Monitors how AI visibility shifts as models, prompts, and competitors change.',
    delivery: 'Monthly Cadence',
    highlight: false,
    features: [
      'Everything in AI Visibility Audit',
      'Prompt and prompt-set tracking across ChatGPT & Perplexity',
      'Brand and competitor visibility surveillance',
      'Classification tracking and entity drift monitoring',
      'New citation opportunity identification',
      'Monthly executive reporting and refinement',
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
            AI Search Optimization Pricing &amp; Timeline.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 pt-2">
            AI Search Optimization pricing depends on the number of pages, prompt sets, target markets, entity modeling, content restructuring, technical scope, and ongoing monitoring required.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-400">
            Final pricing is confirmed after scoping prompt volumes, entity profile complexity, and target language markets.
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
