'use client'

import React from 'react'
import { Percent, TrendingUp, Calculator, ShieldAlert } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const metrics = [
  {
    icon: Percent,
    title: 'ACOS (Advertising Cost of Sales)',
    formula: 'Ad Spend ÷ Attributed Ad Sales × 100%',
    role: 'Campaign Efficiency Metric',
    desc: 'Amazon defines ACOS as the standard benchmark to evaluate advertising efficiency. It is essential for campaign-level keyword and bid calibration, but it does not tell the whole business profitability story in isolation.',
  },
  {
    icon: TrendingUp,
    title: 'TACOS (Total Advertising Cost of Sales)',
    formula: 'Ad Spend ÷ Total Marketplace Revenue × 100%',
    role: 'Business Health & Organic Lift Metric',
    desc: 'TACOS compares total advertising spend against all sales (both ad-attributed and organic). A declining TACOS while total revenue climbs signals that paid velocity is boosting organic discovery and keyword rankings.',
  },
  {
    icon: Calculator,
    title: 'Break-Even ACOS',
    formula: 'Sale Price - (COGS + Amazon Referral Fee + FBA Fee) ÷ Sale Price',
    role: 'The Profit Threshold Boundary',
    desc: 'We model the exact break-even threshold for every hero SKU. An ad campaign operating beneath break-even generates net profit immediately; an aggressive launch campaign might temporarily run at break-even to build ranking velocity.',
  },
  {
    icon: ShieldAlert,
    title: 'Margin-Aware Optimization',
    formula: 'Contribution Margin Dollars > Pure Percentage Optimization',
    role: 'Holistic Growth Philosophy',
    desc: 'Our goal is not simply to chase the lowest possible ACOS. An artificially low ACOS often strangles revenue and allows competitors to capture market share. We balance target efficiency with overall dollar profit expansion.',
  },
]

export default function Economics() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            ACOS, TACOS &amp; Amazon Profitability.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Amazon advertising should never be evaluated through one isolated metric. We structure campaigns around your actual unit economics, Amazon fulfillment fees, and blended account contribution margins.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-8">
          {metrics.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="mb-5 flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                  {item.role}
                </p>
                <h3 className="font-heading text-xl font-medium text-white mb-3">
                  {item.title}
                </h3>

                <p className="mb-4 border-l-2 border-purple-600/60 pl-3.5 font-mono text-xs text-zinc-200 leading-relaxed">
                  <span className="text-zinc-400">Formula: </span>
                  {item.formula}
                </p>

                <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Assessment Callout Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              Economics Assessment
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              Evaluate Your True Amazon Contribution Margins
            </h3>
            <p className="text-sm text-zinc-300 font-normal leading-relaxed">
              We analyze your SKU-level gross margins, Amazon FBA fees, and return allowances to establish realistic, profitable ACOS and TACOS thresholds before spending ad dollars.
            </p>
          </div>
          <PosterButton href="#pricing" variant="primary" className="shrink-0 whitespace-nowrap">
            Review Amazon Pricing &rarr;
          </PosterButton>
        </div>
      </div>
    </section>
  )
}
