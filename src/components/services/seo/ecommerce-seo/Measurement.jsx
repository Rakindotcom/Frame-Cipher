'use client'

import React from 'react'
import { Eye, TrendingUp, MousePointerClick, ShoppingCart, DollarSign, Check } from 'lucide-react'
import AnimatedCounter from '../../../home/AnimatedCounter'

const dimensions = [
  {
    title: 'Organic Visibility',
    icon: Eye,
    lead: 'We monitor how your store appears across relevant organic searches.',
    points: [
      'Search impressions',
      'Organic visibility growth',
      'Indexed catalog pages',
      'High-intent search queries',
      'SERP presence across categories',
      'Product-level visibility',
      'Category & collection visibility',
    ],
    note: 'Tracks total market coverage across search engines.',
  },
  {
    title: 'Product & Category Rankings',
    icon: TrendingUp,
    lead: 'We track priority keywords across important commercial pages to identify:',
    points: [
      'Ranking improvements on target SKUs',
      'Ranking losses and volatility alerts',
      'New keyword opportunities',
      'Underperforming product pages',
      'Underperforming categories',
      'Keyword cannibalization issues',
    ],
    note: 'Ensures priority catalog items gain and maintain position 1–3 rankings.',
  },
  {
    title: 'Organic Clicks & CTR',
    icon: MousePointerClick,
    lead: 'Search impressions do not automatically create website visits. We monitor organic clicks and CTR to identify pages needing improvements to:',
    points: [
      'Search intent alignment',
      'Product & category page titles',
      'Compelling meta descriptions',
      'SERP relevance & rich snippet appeal',
      'Organic search positioning',
    ],
    note: 'High CTR rich results drive more buyers without increasing ad spend.',
  },
  {
    title: 'Organic Conversions',
    icon: ShoppingCart,
    lead: 'We measure what organic visitors do after reaching your store. Depending on your analytics setup, this includes:',
    points: [
      'Product detail page views',
      'Add-to-cart actions',
      'Checkout initiation & progress',
      'Completed organic purchases',
      'B2B / bulk order lead submissions',
    ],
    note: 'Evaluates whether organic search traffic converts into actual shoppers.',
  },
  {
    title: 'Revenue & Business Outcomes',
    icon: DollarSign,
    lead: 'Where reliable ecommerce analytics are available, we connect organic search with business performance:',
    points: [
      'Organic ecommerce revenue',
      'Revenue by organic landing page',
      'Top revenue-driving products',
      'Organic conversion rate (CR%)',
      'Average order value (AOV)',
      'Assisted conversion attribution',
    ],
    note: 'Attribution depends on your analytics configuration and the quality of available data.',
  },
]

const receipts = [
  { value: 184, prefix: '+', suffix: '%', label: 'Organic Ecommerce Revenue Lift', note: 'Measured across long-term catalog clients' },
  { value: 3.8, prefix: '', suffix: 'x', label: 'Product Detail Page Views', note: 'High-intent organic buyer discovery' },
  { value: 92, prefix: '+', suffix: '%', label: 'Category Organic Visibility', note: 'Competitive commercial term penetration' },
  { value: 0, prefix: '', suffix: '%', label: 'Algorithm Penalty Footprint', note: '100% white-hat Google-compliant execution' },
]

export default function Measurement() {
  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Telemetry &amp; ROI // Commercial Performance
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            How We Measure Ecommerce SEO Performance.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Rankings matter, but they do not tell the entire story. We measure performance across the path from search visibility to business outcomes.
          </p>
        </div>

        {/* Modality C / F Replay-on-Scroll Metric Receipts Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {receipts.map((rc, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
            >
              <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                <AnimatedCounter
                  value={rc.value}
                  prefix={rc.prefix}
                  suffix={rc.suffix}
                  replay={true}
                  suffixClassName="text-purple-600"
                />
              </div>
              <h3 className="mt-3 text-sm font-medium text-white">{rc.label}</h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{rc.note}</p>
            </div>
          ))}
        </div>

        {/* 5 Measurement Dimensions Grid - Modality B */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dimensions.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Metric 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.lead}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
