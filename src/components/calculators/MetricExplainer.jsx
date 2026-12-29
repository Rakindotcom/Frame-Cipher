'use client'

import { useState } from 'react'
import { HelpCircle, X } from 'lucide-react'

export const SIMPLE_METRICS = {
  ROAS: {
    name: 'ROAS (Return on Ad Spend)',
    short: 'Sales earned per 1 unit spent on ads.',
    example: '3.0x ROAS means spend $100 → earn $300 in sales.',
    formula: 'Ad Revenue ÷ Ad Spend',
  },
  BREAKEVEN_ROAS: {
    name: 'Break-Even ROAS',
    short: 'Minimum ROAS needed so you do not lose money.',
    example: 'With 40% margin, you need 2.5x ROAS just to cover product + ad costs.',
    formula: '100 ÷ Profit Margin %',
  },
  CPC: {
    name: 'CPC (Cost Per Click)',
    short: 'How much you pay each time someone clicks your ad.',
    example: 'Spend $10 and get 20 clicks → your CPC is $0.50.',
    formula: 'Ad Spend ÷ Total Clicks',
  },
  CPM: {
    name: 'CPM (Cost Per 1,000 Views)',
    short: 'Price to show your ad 1,000 times to people.',
    example: '$8 CPM means 1,000 people saw your ad for $8.',
    formula: '(Ad Spend ÷ Impressions) × 1,000',
  },
  CTR: {
    name: 'CTR (Click-Through Rate)',
    short: 'Percent of viewers who actually click your ad.',
    example: '100 views and 2 clicks → 2.0% CTR. Higher means better creative.',
    formula: '(Clicks ÷ Impressions) × 100',
  },
  CVR: {
    name: 'CVR (Conversion Rate)',
    short: 'Percent of website visitors who buy or submit a lead.',
    example: '100 clicks and 3 orders → 3.0% CVR.',
    formula: '(Orders ÷ Clicks) × 100',
  },
  CPA: {
    name: 'CPA (Cost Per Sale / Lead)',
    short: 'Total ad money spent to win one customer or lead.',
    example: 'Spend $100 and get 5 orders → $20 CPA.',
    formula: 'Ad Spend ÷ Orders',
  },
  AOV: {
    name: 'AOV (Average Order Value)',
    short: 'Average money a customer spends in one order.',
    example: 'Total sales $1,000 from 20 orders → $50 AOV.',
    formula: 'Total Revenue ÷ Total Orders',
  },
  MARGIN: {
    name: 'Profit Margin %',
    short: 'What % of the selling price is left after product/delivery cost.',
    example: 'Sell for $100, cost is $60 → your margin is 40%.',
    formula: '((Price − Cost) ÷ Price) × 100',
  },
  ACOS: {
    name: 'ACoS (Advertising Cost of Sales)',
    short: 'What % of your sales went straight to ads (inverse of ROAS).',
    example: '25% ACoS equals 4.0x ROAS. Lower is more profitable.',
    formula: '(Ad Spend ÷ Ad Revenue) × 100',
  },
}

/**
 * Tap/hover-friendly plain-English tooltip for beginners.
 */
export function MetricHelp({ metricKey, label, className = '' }) {
  const [open, setOpen] = useState(false)
  const info = SIMPLE_METRICS[metricKey]
  if (!info) return null

  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setOpen((v) => !v)
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        aria-label={label || `Explain ${info.name}`}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-zinc-400 transition-colors duration-200 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
      >
        <HelpCircle className="h-3.5 w-3.5" />
      </button>

      {open && (
        <span
          role="tooltip"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-full left-1/2 z-40 mb-2 w-64 -translate-x-1/2 rounded-xl border border-white/[0.14] bg-[#18181B] p-3.5 text-left shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
        >
          <span className="flex items-start justify-between gap-2">
            <span className="font-heading text-xs font-semibold text-white">{info.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-white sm:hidden"
              aria-label="Close help"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
          <span className="mt-1.5 block text-xs font-normal leading-relaxed text-zinc-300">
            {info.short}
          </span>
          <span className="mt-2 block rounded-lg border border-white/[0.08] bg-[#121214] px-2.5 py-1.5 text-[11px] leading-relaxed text-zinc-200">
            {info.example}
          </span>
          <span className="mt-2 block font-mono text-[10px] text-purple-400">
            Formula: {info.formula}
          </span>
        </span>
      )}
    </span>
  )
}
