'use client'

import { useMemo, useState } from 'react'
import {
  RotateCcw,
  Copy,
  Check,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Sliders,
} from 'lucide-react'
import { MetricHelp } from './MetricExplainer'

const CURRENCIES = {
  BDT: { symbol: '৳', label: 'BDT (৳)', code: 'BDT' },
  USD: { symbol: '$', label: 'USD ($)', code: 'USD' },
  GBP: { symbol: '£', label: 'GBP (£)', code: 'GBP' },
  EUR: { symbol: '€', label: 'EUR (€)', code: 'EUR' },
  AED: { symbol: 'AED ', label: 'AED', code: 'AED' },
}

const PRESETS = [
  {
    id: 'bd-ecom',
    label: 'BD E-commerce',
    currency: 'BDT',
    adSpend: 30000,
    productPrice: 1500,
    productCost: 850,
    cpc: 12,
    conversionRate: 2.5,
  },
  {
    id: 'beauty-brand',
    label: 'Beauty & Fashion',
    currency: 'BDT',
    adSpend: 50000,
    productPrice: 2200,
    productCost: 1100,
    cpc: 15,
    conversionRate: 2.8,
  },
  {
    id: 'local-service',
    label: 'Local Service',
    currency: 'USD',
    adSpend: 1000,
    productPrice: 350,
    productCost: 120,
    cpc: 2.4,
    conversionRate: 4.5,
  },
  {
    id: 'global-ecom',
    label: 'Shopify Store',
    currency: 'USD',
    adSpend: 2500,
    productPrice: 85,
    productCost: 34,
    cpc: 0.95,
    conversionRate: 2.4,
  },
  {
    id: 'saas-b2b',
    label: 'SaaS / B2B',
    currency: 'USD',
    adSpend: 5000,
    productPrice: 600,
    productCost: 120,
    cpc: 4.5,
    conversionRate: 2.0,
  },
]

function formatMoney(value, currency) {
  const sym = CURRENCIES[currency]?.symbol || '$'
  if (!Number.isFinite(value)) return `${sym}0`
  const abs = Math.abs(Math.round(value))
  return `${value < 0 ? '-' : ''}${sym}${abs.toLocaleString('en-US')}`
}

function formatMoneyPrecise(value, currency) {
  const sym = CURRENCIES[currency]?.symbol || '$'
  if (!Number.isFinite(value)) return `${sym}0`
  const rounded = Math.round(value * 100) / 100
  return `${rounded < 0 ? '-' : ''}${sym}${Math.abs(rounded).toLocaleString('en-US', {
    minimumFractionDigits: rounded % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}

export default function SimpleAdsPlanner() {
  const [currency, setCurrency] = useState('BDT')
  const [adSpend, setAdSpend] = useState(30000)
  const [productPrice, setProductPrice] = useState(1500)
  const [productCost, setProductCost] = useState(850)
  const [cpc, setCpc] = useState(12)
  const [conversionRate, setConversionRate] = useState(2.5)
  const [activePreset, setActivePreset] = useState('bd-ecom')
  const [showWhatIf, setShowWhatIf] = useState(false)
  const [cpcShift, setCpcShift] = useState(0)
  const [cvrShift, setCvrShift] = useState(0)
  const [copied, setCopied] = useState(false)

  const applyPreset = (preset) => {
    setActivePreset(preset.id)
    setCurrency(preset.currency)
    setAdSpend(preset.adSpend)
    setProductPrice(preset.productPrice)
    setProductCost(preset.productCost)
    setCpc(preset.cpc)
    setConversionRate(preset.conversionRate)
    setCpcShift(0)
    setCvrShift(0)
  }

  const handleReset = () => applyPreset(PRESETS[0])

  const result = useMemo(() => {
    const safeSpend = Math.max(0, Number(adSpend) || 0)
    const safePrice = Math.max(0, Number(productPrice) || 0)
    const safeCost = Math.max(0, Number(productCost) || 0)
    const effectiveCpc = Math.max(0.01, (Number(cpc) || 0.01) * (1 + cpcShift / 100))
    const effectiveCvr = Math.max(0.05, (Number(conversionRate) || 0.05) * (1 + cvrShift / 100))

    const clicks = safeSpend / effectiveCpc
    const orders = clicks * (effectiveCvr / 100)
    const revenue = orders * safePrice
    const totalProductCost = orders * safeCost
    const netProfit = revenue - totalProductCost - safeSpend
    const roas = safeSpend > 0 ? revenue / safeSpend : 0
    const cpa = orders > 0 ? safeSpend / orders : 0
    const marginPct = safePrice > 0 ? ((safePrice - safeCost) / safePrice) * 100 : 0
    const breakEvenRoas = marginPct > 0 ? 100 / marginPct : Infinity
    const profitPerOrder = Math.max(0, safePrice - safeCost)
    const maxSafeCpa = profitPerOrder
    const acos = revenue > 0 ? (safeSpend / revenue) * 100 : 0

    let status = 'profitable'
    let verdictTitle = 'Positive contribution after ads'
    let verdictDesc = `You earn ${formatMoney(netProfit, currency)} in contribution after ads and product costs (before fixed overhead).`

    if (marginPct <= 0) {
      status = 'loss'
      verdictTitle = 'Price is lower than or equal to cost'
      verdictDesc = 'Raise your selling price or reduce product cost before running ads.'
    } else if (netProfit < 0) {
      status = 'loss'
      verdictTitle = 'Losing money at these numbers'
      verdictDesc = `To stop losing money, reach at least ${breakEvenRoas.toFixed(2)}x ROAS or keep cost per sale below ${formatMoneyPrecise(maxSafeCpa, currency)}.`
    } else if (netProfit < safeSpend * 0.15) {
      status = 'tight'
      verdictTitle = 'Tight contribution margin'
      verdictDesc = `You are above break-even, but a small rise in CPC could erase contribution. Target a buffer above ${breakEvenRoas.toFixed(2)}x ROAS before scaling.`
    }

    const revTotal = Math.max(revenue, totalProductCost + safeSpend, 1)
    const costBarPct = Math.min(100, (totalProductCost / revTotal) * 100)
    const adBarPct = Math.min(100 - costBarPct, (safeSpend / revTotal) * 100)
    const profitBarPct = netProfit > 0 ? Math.min(100 - costBarPct - adBarPct, (netProfit / revTotal) * 100) : 0

    return {
      clicks,
      orders,
      revenue,
      totalProductCost,
      netProfit,
      roas,
      cpa,
      marginPct,
      breakEvenRoas,
      maxSafeCpa,
      acos,
      effectiveCpc,
      effectiveCvr,
      status,
      verdictTitle,
      verdictDesc,
      costBarPct,
      adBarPct,
      profitBarPct,
    }
  }, [adSpend, productPrice, productCost, cpc, conversionRate, cpcShift, cvrShift, currency])

  const handleCopySummary = async () => {
    const text = [
      `Frame Cipher Quick Ad Plan (${CURRENCIES[currency].code})`,
      `Ad Budget: ${formatMoney(adSpend, currency)}`,
      `Expected Clicks: ${Math.round(result.clicks).toLocaleString()} (CPC: ${formatMoneyPrecise(result.effectiveCpc, currency)})`,
      `Expected Orders: ${Math.round(result.orders).toLocaleString()} (CVR: ${result.effectiveCvr.toFixed(1)}%)`,
      `Total Sales: ${formatMoney(result.revenue, currency)}`,
      `ROAS: ${result.roas.toFixed(2)}x (Break-even: ${Number.isFinite(result.breakEvenRoas) ? `${result.breakEvenRoas.toFixed(2)}x` : 'N/A'})`,
      `Cost Per Sale (CPA): ${formatMoneyPrecise(result.cpa, currency)}`,
      `Contribution After Ads (before overhead): ${formatMoney(result.netProfit, currency)}`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  }

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
      {/* Header row */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl">
            Simple Ad Profit &amp; ROAS Planner
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            New to ads? Start here. Pick a sample business below, enter 4 simple numbers, and see
            instantly whether your campaign makes or loses money — in plain English.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-white/[0.1] bg-[#18181B] p-1">
            {Object.values(CURRENCIES).map((cur) => (
              <button
                key={cur.code}
                type="button"
                onClick={() => setCurrency(cur.code)}
                className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors duration-200 ${
                  currency === cur.code
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cur.code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#18181B] px-3.5 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-white/[0.2] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 1-click Business Presets */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium text-zinc-400">Quick examples:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`min-h-[36px] rounded-full border px-3.5 text-xs font-medium transition-colors duration-200 ${
              activePreset === preset.id
                ? 'border-purple-600 bg-purple-600/15 text-white'
                : 'border-white/[0.08] bg-[#18181B] text-zinc-400 hover:border-white/[0.18] hover:text-white'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Main 2-column Planner */}
      <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        {/* Left: Simple Inputs */}
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-white">Your Ad Budget</span>
              <span className="mt-0.5 block text-xs text-zinc-400">How much you plan to spend</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-zinc-400">
                  {CURRENCIES[currency].symbol}
                </span>
                <input
                  type="number"
                  min="0"
                  value={adSpend}
                  onChange={(e) => {
                    setActivePreset('')
                    setAdSpend(Number(e.target.value) || 0)
                  }}
                  className="h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] pl-10 pr-3 font-mono text-sm font-medium text-white tabular-nums transition-colors duration-200 focus:border-purple-600 focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Product / Service Price</span>
                <MetricHelp metricKey="AOV" />
              </span>
              <span className="mt-0.5 block text-xs text-zinc-400">What one customer pays you</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-zinc-400">
                  {CURRENCIES[currency].symbol}
                </span>
                <input
                  type="number"
                  min="0"
                  value={productPrice}
                  onChange={(e) => {
                    setActivePreset('')
                    setProductPrice(Number(e.target.value) || 0)
                  }}
                  className="h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] pl-10 pr-3 font-mono text-sm font-medium text-white tabular-nums transition-colors duration-200 focus:border-purple-600 focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Product / Delivery Cost</span>
                <MetricHelp metricKey="MARGIN" />
              </span>
              <span className="mt-0.5 block text-xs text-zinc-400">Your cost before ads</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-zinc-400">
                  {CURRENCIES[currency].symbol}
                </span>
                <input
                  type="number"
                  min="0"
                  value={productCost}
                  onChange={(e) => {
                    setActivePreset('')
                    setProductCost(Number(e.target.value) || 0)
                  }}
                  className="h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] pl-10 pr-3 font-mono text-sm font-medium text-white tabular-nums transition-colors duration-200 focus:border-purple-600 focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Cost Per Click (CPC)</span>
                <MetricHelp metricKey="CPC" />
              </span>
              <span className="mt-0.5 block text-xs text-zinc-400">Average price per click</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-zinc-400">
                  {CURRENCIES[currency].symbol}
                </span>
                <input
                  type="number"
                  min="0.01"
                  step="0.1"
                  value={cpc}
                  onChange={(e) => {
                    setActivePreset('')
                    setCpc(Number(e.target.value) || 0)
                  }}
                  className="h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] pl-10 pr-3 font-mono text-sm font-medium text-white tabular-nums transition-colors duration-200 focus:border-purple-600 focus:outline-none"
                />
              </div>
            </label>
          </div>

          {/* Conversion Rate Slider */}
          <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Website / Inbox Buy Rate (CVR)</span>
                <MetricHelp metricKey="CVR" />
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-purple-400">
                {conversionRate}%
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="15"
              step="0.1"
              value={conversionRate}
              onChange={(e) => {
                setActivePreset('')
                setConversionRate(Number(e.target.value))
              }}
              className="mt-3 w-full cursor-pointer accent-purple-600"
            />
            <p className="mt-1.5 text-xs text-zinc-400">
              Out of every 100 people who click, roughly{' '}
              <span className="font-semibold text-white">{conversionRate}</span> place an order or
              book a call.
            </p>
          </div>

          {/* Optional Advanced What-If Toggle */}
          <div className="rounded-xl border border-white/[0.08] bg-[#18181B]">
            <button
              type="button"
              onClick={() => setShowWhatIf((v) => !v)}
              className="flex min-h-[46px] w-full items-center justify-between px-4 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-purple-600" />
                <span>What-if test (Advanced)</span>
              </span>
              <span className="text-xs text-zinc-400">{showWhatIf ? 'Hide' : 'Try scenarios'}</span>
            </button>

            {showWhatIf && (
              <div className="space-y-4 border-t border-white/[0.08] p-4">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300">If CPC changes</span>
                    <span className="font-mono font-semibold tabular-nums text-white">
                      {cpcShift > 0 ? `+${cpcShift}%` : `${cpcShift}%`} ({formatMoneyPrecise(result.effectiveCpc, currency)})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="60"
                    step="5"
                    value={cpcShift}
                    onChange={(e) => setCpcShift(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer accent-purple-600"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300">If conversion rate changes</span>
                    <span className="font-mono font-semibold tabular-nums text-white">
                      {cvrShift > 0 ? `+${cvrShift}%` : `${cvrShift}%`} ({result.effectiveCvr.toFixed(1)}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="60"
                    step="5"
                    value={cvrShift}
                    onChange={(e) => setCvrShift(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer accent-purple-600"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Clear Plain-English Results */}
        <div
          aria-live="polite"
          className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6"
        >
          <div className="space-y-5">
            {/* Instant Profit/Loss Verdict */}
            <div
              className={`flex items-start gap-3 rounded-xl border p-4 ${
                result.status === 'profitable'
                  ? 'border-emerald-500/30 bg-emerald-500/10'
                  : result.status === 'tight'
                    ? 'border-amber-500/30 bg-amber-500/10'
                    : 'border-rose-500/30 bg-rose-500/10'
              }`}
            >
              {result.status === 'profitable' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    result.status === 'tight' ? 'text-amber-400' : 'text-rose-400'
                  }`}
                />
              )}
              <div>
                <p className="font-heading text-sm font-semibold text-white">
                  {result.verdictTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                  {result.verdictDesc}
                </p>
              </div>
            </div>

            {/* 4 Key Headline Numbers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Contribution after ads</span>
                </span>
                <p
                  className={`mt-1.5 font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
                    result.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatMoney(result.netProfit, currency)}
                </p>
                <span className="mt-1 block text-xs text-zinc-400">
                  Before overhead · {formatMoney(result.revenue, currency)} sales
                </span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Your ROAS</span>
                  <MetricHelp metricKey="ROAS" />
                </span>
                <p className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                  {result.roas.toFixed(2)}x
                </p>
                <span className="mt-1 block text-xs text-zinc-400">
                  Break-even: {Number.isFinite(result.breakEvenRoas) ? `${result.breakEvenRoas.toFixed(2)}x` : 'N/A'}
                </span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Expected Orders</span>
                </span>
                <p className="mt-1.5 font-heading text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl">
                  {Math.round(result.orders).toLocaleString()}
                </p>
                <span className="mt-1 block text-xs text-zinc-400 tabular-nums">
                  From {Math.round(result.clicks).toLocaleString()} clicks
                </span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Cost Per Sale</span>
                  <MetricHelp metricKey="CPA" />
                </span>
                <p className="mt-1.5 font-heading text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl">
                  {formatMoneyPrecise(result.cpa, currency)}
                </p>
                <span className="mt-1 block text-xs text-zinc-400 tabular-nums">
                  Max safe: {formatMoneyPrecise(result.maxSafeCpa, currency)}
                </span>
              </div>
            </div>

            {/* Visual Money Breakdown Bar */}
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-zinc-300">
                <span className="font-medium">Where every sale goes</span>
                <span className="tabular-nums text-zinc-400">
                  Margin: {result.marginPct.toFixed(0)}% · ACoS: {result.acos.toFixed(0)}%
                </span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#121214]">
                <div
                  className="bg-zinc-500 transition-all duration-300"
                  style={{ width: `${result.costBarPct}%` }}
                  title="Product cost"
                />
                <div
                  className="bg-purple-600 transition-all duration-300"
                  style={{ width: `${result.adBarPct}%` }}
                  title="Ad spend"
                />
                <div
                  className="bg-emerald-500 transition-all duration-300"
                  style={{ width: `${result.profitBarPct}%` }}
                  title="Net profit"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-500" />
                  Product cost ({formatMoney(result.totalProductCost, currency)})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-purple-600" />
                  Ad spend ({formatMoney(adSpend, currency)})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Contribution after ads ({formatMoney(Math.max(0, result.netProfit), currency)})
                </span>
              </div>
            </div>

            {/* Plain-English Breakdown */}
            <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4 sm:p-5 space-y-3.5">
              <div className="font-heading text-sm font-medium text-white">
                In plain English
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-lg border border-white/[0.06] bg-[#18181B] px-3 py-2.5">
                  <span className="block text-xs text-zinc-400">You spend</span>
                  <span className="mt-0.5 block font-heading text-sm font-semibold text-white tabular-nums sm:text-base">
                    {formatMoney(adSpend, currency)}
                  </span>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#18181B] px-3 py-2.5">
                  <span className="block text-xs text-zinc-400">Est. clicks</span>
                  <span className="mt-0.5 block font-heading text-sm font-semibold text-white tabular-nums sm:text-base">
                    ~{Math.round(result.clicks).toLocaleString()}
                  </span>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#18181B] px-3 py-2.5">
                  <span className="block text-xs text-zinc-400">Est. orders</span>
                  <span className="mt-0.5 block font-heading text-sm font-semibold text-white tabular-nums sm:text-base">
                    ~{Math.round(result.orders).toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="border-t border-white/[0.06] pt-3 text-sm leading-relaxed text-zinc-300">
                For every{' '}
                <strong className="font-semibold text-white tabular-nums">
                  {CURRENCIES[currency].symbol}1
                </strong>{' '}
                spent on ads, you bring back{' '}
                <strong className="font-semibold text-purple-400 tabular-nums">
                  {CURRENCIES[currency].symbol}
                  {result.roas.toFixed(2)}
                </strong>{' '}
                in sales.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <TrendingUp className="h-3.5 w-3.5 text-purple-600" />
              Updates instantly as you type
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-white/[0.08]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied summary</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-purple-600" />
                  <span>Copy summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
