'use client'

import React from 'react'
import { Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const plans = [
  {
    name: 'Starter Store',
    price: '৳35,000',
    period: '/month',
    scope: 'Up to 100 products',
    bestFor: 'Small ecommerce stores',
    highlight: false,
    features: [
      'Ecommerce SEO audit',
      'Keyword and search intent research',
      'Product page optimization (core SKUs)',
      'Category page optimization',
      'Technical SEO audit & essential fixes',
      'Product structured data (Schema)',
      'Monthly performance reporting',
    ],
  },
  {
    name: 'Growth Store',
    price: '৳60,000',
    period: '/month',
    scope: 'Up to 500 products',
    bestFor: 'Growing ecommerce businesses',
    highlight: true,
    badge: 'Most Popular',
    features: [
      'Comprehensive store & catalog audit',
      'Full keyword & search intent mapping',
      'Priority product & collection optimization',
      'Site architecture & hierarchy review',
      'Internal linking distribution strategy',
      'Advanced Product Schema & Rich Snippets',
      'Faceted navigation & canonical controls',
      'Core Web Vitals & speed optimization',
      'Bi-weekly monitoring & monthly reporting',
    ],
  },
  {
    name: 'Large Catalog',
    price: '৳100,000',
    period: '/month',
    scope: '500+ products',
    bestFor: 'Large and complex stores',
    highlight: false,
    features: [
      'Enterprise catalog architecture systems',
      'Crawl efficiency & indexation governance',
      'Scalable category & subcategory optimization',
      'Duplicate URL & parameter management',
      'Automated product schema validation',
      'Google Merchant Center feed optimization',
      'Content-led link building & digital PR',
      'Developer coordination for code-level fixes',
      'Dedicated weekly reporting & sync',
    ],
  },
  {
    name: 'Custom Enterprise',
    price: 'Custom',
    period: '',
    scope: 'Custom scope',
    bestFor: 'Complex or enterprise ecommerce',
    highlight: false,
    features: [
      'Multi-market & international SEO (Hreflang)',
      'Multi-currency / multi-language catalog setup',
      'Custom headless / Next.js ecommerce SEO',
      'Dedicated technical SEO engineer',
      'Custom reporting dashboards & API integrations',
      'Comprehensive digital PR & authority building',
      'Direct developer implementation support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Ecommerce SEO Pricing in Bangladesh.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Ecommerce SEO pricing depends on catalog size, platform complexity, competition, technical requirements, and the amount of ongoing optimization required. Our plans provide a starting framework.
          </p>
        </div>

        {/* 4 Plans Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                plan.highlight
                  ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 before:bg-gradient-to-r before:from-transparent before:via-purple-500 before:to-transparent'
                  : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Plan 0{idx + 1}
                  </span>
                  {plan.badge && (
                    <span className="rounded-full bg-purple-600 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-white">
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums whitespace-nowrap">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="font-mono text-xs text-zinc-400">{plan.period}</span>
                  )}
                </div>

                <div className="mt-4 space-y-1 rounded-xl bg-white/[0.03] p-3 border border-white/[0.04]">
                  <div className="font-mono text-[11px] text-zinc-400">
                    Catalog: <span className="font-semibold text-white">{plan.scope}</span>
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400">
                    Best for: <span className="text-emerald-400">{plan.bestFor}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {plan.features.map((feat, fIdx) => (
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
                  variant={plan.highlight ? 'primary' : 'outline'}
                >
                  Select Plan &rarr;
                </PosterButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
