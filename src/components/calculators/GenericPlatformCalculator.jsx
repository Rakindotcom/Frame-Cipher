'use client'

import { useId, useState, useMemo } from 'react'
import Link from 'next/link'
import { generateBrandedPdfReport } from '@/lib/pdf/generateBrandedReport'
import {
  Download,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { MetricHelp } from './MetricExplainer'
import {
  FX_ASSUMPTION_DATE,
  validateMoney,
  validateMargin,
  validatePercent,
  reverseBudget,
  funnelProjection,
  convertCurrency,
  formatCurrency,
  formatCurrencyPdf,
  formatNumber,
} from '@/lib/calculators/metrics'

const CURRENCY_OPTIONS = ['BDT', 'USD']

function getDefaults(slug, currency, fxRate) {
  const cpcUsd =
    slug === 'linkedin-ads'
      ? 8.5
      : slug === 'amazon-ads'
        ? 1.2
        : slug === 'microsoft-ads'
          ? 1.8
          : slug === 'pinterest-ads'
            ? 0.65
            : slug === 'remarketing'
              ? 0.75
              : 3.5

  const ctr =
    slug === 'linkedin-ads'
      ? '0.8'
      : slug === 'amazon-ads'
        ? '1.2'
        : slug === 'remarketing'
          ? '1.5'
          : '1.8'

  const cvr =
    slug === 'remarketing'
      ? '6.5'
      : slug === 'lead-generation-ads'
        ? '8.0'
        : '3.0'

  if (currency === 'BDT') {
    return {
      revenueGoal: '150000',
      aov: '1800',
      margin: '35',
      cpc: String(Math.max(5, Math.round(cpcUsd * fxRate * 0.25))),
      ctr,
      cvr,
    }
  }
  return {
    revenueGoal: '50000',
    aov: '120',
    margin: '45',
    cpc: String(cpcUsd),
    ctr,
    cvr,
  }
}

export default function GenericPlatformCalculator({ config }) {
  const uid = useId()
  const [currency, setCurrency] = useState('BDT')
  const [fxBdtPerUsd, setFxBdtPerUsd] = useState('118')
  const fxRate = Number(fxBdtPerUsd) > 0 ? Number(fxBdtPerUsd) : 118

  const init = getDefaults(config.slug, 'BDT', 118)
  const [revenueGoal, setRevenueGoal] = useState(init.revenueGoal)
  const [aov, setAov] = useState(init.aov)
  const [margin, setMargin] = useState(init.margin)
  const [cpcEstimate, setCpcEstimate] = useState(init.cpc)
  const [ctrEstimate, setCtrEstimate] = useState(init.ctr)
  const [cvrEstimate, setCvrEstimate] = useState(init.cvr)
  const [clientName, setClientName] = useState('')
  const [downloading, setDownloading] = useState(false)

  const handleCurrencySwitch = (nextCurrency) => {
    if (nextCurrency === currency) return
    const conv = (raw) => {
      const n = Number(String(raw).replace(/,/g, ''))
      if (!Number.isFinite(n) || raw.trim() === '') return raw
      const out = convertCurrency(n, currency, nextCurrency, fxRate)
      if (out === null) return raw
      return nextCurrency === 'BDT' ? String(Math.round(out)) : String(Number(out.toFixed(2)))
    }
    setRevenueGoal(conv(revenueGoal))
    setAov(conv(aov))
    setCpcEstimate(conv(cpcEstimate))
    setCurrency(nextCurrency)
  }

  const handleReset = () => {
    const d = getDefaults(config.slug, currency, fxRate)
    setRevenueGoal(d.revenueGoal)
    setAov(d.aov)
    setMargin(d.margin)
    setCpcEstimate(d.cpc)
    setCtrEstimate(d.ctr)
    setCvrEstimate(d.cvr)
  }

  const vGoal = validateMoney(revenueGoal, { allowZero: false, label: 'Target revenue' })
  const vAov = validateMoney(aov, { allowZero: false, label: 'Average order value' })
  const vMargin = validateMargin(margin)
  const vCpc = validateMoney(cpcEstimate, { allowZero: false, label: 'Estimated CPC' })
  const vCtr = validatePercent(ctrEstimate, { min: 0.05, max: 100, allowZero: false, label: 'CTR %' })
  const vCvr = validatePercent(cvrEstimate, { min: 0.05, max: 100, allowZero: false, label: 'CVR %' })

  const hasValidationError = Boolean(
    vGoal.error || vAov.error || vMargin.error || vCpc.error || vCtr.error || vCvr.error
  )

  const calc = useMemo(() => {
    if (hasValidationError) return null

    const rev = reverseBudget({
      revenueGoal: vGoal.value,
      aov: vAov.value,
      cpc: vCpc.value,
      ctrPct: vCtr.value,
      cvrPct: vCvr.value,
      retention: 1.0,
      days: 30,
      isRevenueObjective: true,
    })
    if (rev.error) return null

    const main = funnelProjection({
      budget: rev.value.recommendedBudget,
      cpc: vCpc.value,
      ctrPct: vCtr.value,
      cvrPct: vCvr.value,
      retention: 1.0,
      aov: vAov.value,
      marginPct: vMargin.value,
      isRevenueObjective: true,
    })
    if (main.error) return null

    const m = main.value
    let secondaryKpiLabel = 'Break-Even ROAS'
    let secondaryKpiValue = `${m.breakEvenRoas.toFixed(2)}x`
    if (config.slug === 'amazon-ads' && m.acos !== null) {
      secondaryKpiLabel = 'Projected ACoS'
      secondaryKpiValue = `${m.acos.toFixed(1)}%`
    }

    const status =
      m.contributionAfterAds < 0
        ? 'loss'
        : m.roas < m.breakEvenRoas * 1.2
          ? 'tight'
          : 'profitable'

    const verdict =
      status === 'profitable'
        ? `Projected contribution after ads: ${formatCurrency(m.contributionAfterAds, currency)} (before overhead).`
        : status === 'tight'
          ? `Thin margin: small CPC increases could remove your contribution. Break-even ROAS is ${m.breakEvenRoas.toFixed(2)}x.`
          : `Unprofitable at these assumptions: projected CPA (${formatCurrency(m.cpa, currency)}) exceeds break-even CPA (${formatCurrency(m.breakEvenCpa, currency)}).`

    const cogsAmount = m.revenue * (1 - vMargin.value / 100)
    const totalStack = Math.max(m.revenue, m.budget + cogsAmount, 1)
    const costBarPct = Math.min(100, (cogsAmount / totalStack) * 100)
    const adBarPct = Math.min(100 - costBarPct, (m.budget / totalStack) * 100)
    const profitBarPct =
      m.contributionAfterAds > 0
        ? Math.min(100 - costBarPct - adBarPct, (m.contributionAfterAds / totalStack) * 100)
        : 0

    const spendMultipliers = [
      { id: 'low', label: '0.7× Spend Level', mult: 0.7, note: '70% of target budget at the same CPC/CVR assumptions.' },
      { id: 'recommended', label: '1.0× Target Spend', mult: 1.0, note: 'Budget calibrated to reach your target revenue.' },
      { id: 'high', label: '1.5× Spend Level', mult: 1.5, note: '150% spend assuming constant efficiency (actual scale may raise CPC).' },
    ]

    const scenarios = spendMultipliers.map((s) => {
      const f = funnelProjection({
        budget: m.budget * s.mult,
        cpc: vCpc.value,
        ctrPct: vCtr.value,
        cvrPct: vCvr.value,
        retention: 1.0,
        aov: vAov.value,
        marginPct: vMargin.value,
        isRevenueObjective: true,
      }).value
      return {
        id: s.id,
        label: s.label,
        budgetFormatted: formatCurrency(f.budget, currency),
        budgetPdf: formatCurrencyPdf(f.budget, currency),
        conversions: formatNumber(f.conversions, 1),
        revenueFormatted: formatCurrency(f.revenue, currency),
        revenuePdf: formatCurrencyPdf(f.revenue, currency),
        roas: f.roas.toFixed(2),
        profitFormatted: formatCurrency(f.contributionAfterAds, currency),
        profitPdf: formatCurrencyPdf(f.contributionAfterAds, currency),
        note: s.note,
      }
    })

    const recommendations = [
      `Break-even ROAS is ${m.breakEvenRoas.toFixed(2)}x at ${vMargin.value}% gross margin. Projected ROAS is ${m.roas.toFixed(2)}x.`,
      `At ${formatCurrency(vCpc.value, currency)} CPC and ${vCvr.value}% CVR, projected cost per customer (CPA) is ${formatCurrency(m.cpa, currency)}.`,
      `Impressions (${formatNumber(m.impressions)}) are derived directly from clicks (${formatNumber(m.clicks)}) ÷ CTR (${vCtr.value}%).`,
    ]

    const summaryParagraph = `Based on the assumptions above for ${config.shortTitle}, reaching ${formatCurrencyPdf(m.revenue, currency)} at ${formatCurrencyPdf(vAov.value, currency)} AOV requires ~${formatNumber(m.conversions, 1)} conversions and an estimated ${formatCurrencyPdf(m.budget, currency)} ad spend (${m.roas.toFixed(2)}x ROAS).`

    return {
      main: m,
      secondaryKpiLabel,
      secondaryKpiValue,
      status,
      verdict,
      costBarPct,
      adBarPct,
      profitBarPct,
      scenarios,
      recommendations,
      summaryParagraph,
    }
  }, [hasValidationError, vGoal.value, vAov.value, vMargin.value, vCpc.value, vCtr.value, vCvr.value, config.slug, config.shortTitle, currency])

  const handleDownloadPdf = async () => {
    if (!calc) return
    setDownloading(true)
    try {
      await generateBrandedPdfReport({
        reportTitle: `${config.title} Estimate`,
        platformName: config.shortTitle,
        clientName: clientName || 'Confidential Client',
        preparedBy: 'Frame Cipher Media Team',
        currency,
        country: 'User-Specified Market',
        industry: 'User-Specified Vertical',
        fxRateNote: `FX assumption (${FX_ASSUMPTION_DATE}): 1 USD = ${fxRate} BDT (editable)`,
        inputsRows: [
          ['Target Revenue', formatCurrencyPdf(vGoal.value, currency)],
          ['Average Order Value (AOV)', formatCurrencyPdf(vAov.value, currency)],
          ['Gross Margin (after COGS)', `${vMargin.value}%`],
          ['Estimated CPC', formatCurrencyPdf(vCpc.value, currency)],
          ['Estimated CTR', `${vCtr.value}%`],
          ['Estimated CVR', `${vCvr.value}%`],
        ],
        assumptionsList: [
          'All CPC, CTR, and CVR values are user-editable planning assumptions, not platform guarantees.',
          'Spend levels (0.7× / 1.0× / 1.5×) hold CPC and CVR constant; real campaigns can experience diminishing returns at higher spend.',
          'Contribution after ads excludes shipping, payment fees, returns, and fixed overhead unless factored into margin.',
        ],
        summaryRows: [
          ['Recommended Ad Spend', formatCurrencyPdf(calc.main.budget, currency)],
          ['Projected Revenue', formatCurrencyPdf(calc.main.revenue, currency)],
          ['Projected ROAS', `${calc.main.roas.toFixed(2)}x`],
          [calc.secondaryKpiLabel, calc.secondaryKpiValue],
          ['Break-Even ROAS', `${calc.main.breakEvenRoas.toFixed(2)}x`],
          ['Cost Per Customer (CPA)', formatCurrencyPdf(calc.main.cpa, currency)],
          ['Contribution After Ads (Before Overhead)', formatCurrencyPdf(calc.main.contributionAfterAds, currency)],
          ['Clicks Required', `${formatNumber(calc.main.clicks)} clicks`],
          ['Estimated Impressions (Clicks ÷ CTR)', `${formatNumber(calc.main.impressions)} impressions`],
        ],
        scenarios: calc.scenarios.map((s) => ({
          ...s,
          budgetFormatted: s.budgetPdf,
          revenueFormatted: s.revenuePdf,
          profitFormatted: s.profitPdf,
        })),
        recommendations: calc.recommendations,
        summaryParagraph: calc.summaryParagraph,
      })
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h4 className="font-heading text-xl font-medium text-white">
              {config.shortTitle} Budget &amp; Unit Economics Estimator
            </h4>
            <p className="mt-1 text-sm text-zinc-400">
              Planning assumptions — edit with your account data. All metrics update live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-full border border-white/[0.1] bg-[#18181B] p-1" role="group" aria-label="Currency selector">
              {CURRENCY_OPTIONS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleCurrencySwitch(code)}
                  aria-pressed={currency === code}
                  className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    currency === code ? 'bg-purple-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <label htmlFor={`${uid}-fx`} className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span>1 USD =</span>
              <input
                id={`${uid}-fx`}
                type="number"
                min="1"
                value={fxBdtPerUsd}
                onChange={(e) => setFxBdtPerUsd(e.target.value)}
                className="h-8 w-16 rounded-lg border border-white/[0.12] bg-[#18181B] px-2 font-mono text-xs text-white tabular-nums focus:border-purple-600 focus:outline-none"
              />
              <span>BDT</span>
            </label>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#18181B] px-3.5 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* Inputs */}
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-goal`} className="block text-sm font-medium text-white">
                  Target Revenue ({currency})
                </label>
                <input
                  id={`${uid}-goal`}
                  type="number"
                  min="1"
                  value={revenueGoal}
                  onChange={(e) => setRevenueGoal(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vGoal.error && <p className="mt-1 text-xs text-rose-400">{vGoal.message}</p>}
              </div>

              <div>
                <label htmlFor={`${uid}-aov`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <span>Average Order Value ({currency})</span>
                  <MetricHelp metricKey="AOV" />
                </label>
                <input
                  id={`${uid}-aov`}
                  type="number"
                  min="1"
                  value={aov}
                  onChange={(e) => setAov(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vAov.error && <p className="mt-1 text-xs text-rose-400">{vAov.message}</p>}
              </div>

              <div>
                <label htmlFor={`${uid}-margin`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <span>Gross Margin % (after COGS)</span>
                  <MetricHelp metricKey="MARGIN" />
                </label>
                <input
                  id={`${uid}-margin`}
                  type="number"
                  min="1"
                  max="99"
                  value={margin}
                  onChange={(e) => setMargin(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vMargin.error ? (
                  <p className="mt-1 text-xs text-rose-400">{vMargin.message}</p>
                ) : (
                  <p className="mt-1 text-[11px] text-zinc-400">After product cost (COGS); excludes overhead.</p>
                )}
              </div>

              <div>
                <label htmlFor={`${uid}-cpc`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <span>Estimated CPC ({currency})</span>
                  <MetricHelp metricKey="CPC" />
                </label>
                <input
                  id={`${uid}-cpc`}
                  type="number"
                  min="0.01"
                  step="any"
                  value={cpcEstimate}
                  onChange={(e) => setCpcEstimate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vCpc.error && <p className="mt-1 text-xs text-rose-400">{vCpc.message}</p>}
              </div>

              <div>
                <label htmlFor={`${uid}-ctr`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <span>Estimated CTR (%)</span>
                  <MetricHelp metricKey="CTR" />
                </label>
                <input
                  id={`${uid}-ctr`}
                  type="number"
                  min="0.05"
                  max="100"
                  step="0.1"
                  value={ctrEstimate}
                  onChange={(e) => setCtrEstimate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vCtr.error ? (
                  <p className="mt-1 text-xs text-rose-400">{vCtr.message}</p>
                ) : (
                  <p className="mt-1 text-[11px] text-zinc-400">Used to compute impressions = clicks ÷ CTR.</p>
                )}
              </div>

              <div>
                <label htmlFor={`${uid}-cvr`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <span>Estimated CVR (%)</span>
                  <MetricHelp metricKey="CVR" />
                </label>
                <input
                  id={`${uid}-cvr`}
                  type="number"
                  min="0.05"
                  max="100"
                  step="0.1"
                  value={cvrEstimate}
                  onChange={(e) => setCvrEstimate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vCvr.error && <p className="mt-1 text-xs text-rose-400">{vCvr.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor={`${uid}-client`} className="block text-xs font-medium text-zinc-400">
                Client / Brand Name (optional — printed on PDF report)
              </label>
              <input
                id={`${uid}-client`}
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Acme Store"
                className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.1] bg-[#18181B] px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-purple-600"
              />
            </div>
          </div>

          {/* Outputs */}
          <div aria-live="polite" className="space-y-4 rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6">
            {!calc ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-zinc-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Fix the highlighted input fields to calculate your forecast.</span>
              </div>
            ) : (
              <div
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                  calc.status === 'profitable'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-zinc-200'
                    : calc.status === 'tight'
                      ? 'border-amber-500/30 bg-amber-500/10 text-zinc-200'
                      : 'border-rose-500/30 bg-rose-500/10 text-zinc-200'
                }`}
              >
                {calc.status === 'profitable' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      calc.status === 'tight' ? 'text-amber-400' : 'text-rose-400'
                    }`}
                  />
                )}
                <span>{calc.verdict}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <div className="text-xs text-zinc-400">Recommended Ad Budget</div>
                <div className="mt-1.5 font-heading text-2xl font-semibold tabular-nums text-white">
                  {calc ? formatCurrency(calc.main.budget, currency) : '—'}
                </div>
                <div className="mt-1 text-xs text-zinc-400 tabular-nums">
                  {calc ? `~${formatNumber(calc.main.clicks)} clicks · ~${formatNumber(calc.main.impressions)} impr.` : 'Enter valid inputs'}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Projected ROAS</span>
                  <MetricHelp metricKey="ROAS" />
                </div>
                <div className="mt-1.5 font-heading text-2xl font-semibold tabular-nums text-purple-400">
                  {calc ? `${calc.main.roas.toFixed(2)}x` : '—'}
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  {calc ? `${calc.secondaryKpiLabel}: ${calc.secondaryKpiValue}` : '—'}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <div className="text-xs text-zinc-400">Contribution After Ads</div>
                <div
                  className={`mt-1.5 font-heading text-xl font-semibold tabular-nums ${
                    !calc ? 'text-zinc-400' : calc.main.contributionAfterAds >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {calc ? formatCurrency(calc.main.contributionAfterAds, currency) : '—'}
                </div>
                <div className="mt-1 text-[11px] text-zinc-400">Before fixed overhead</div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-4">
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Cost Per Customer (CPA)</span>
                  <MetricHelp metricKey="CPA" />
                </div>
                <div className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-white">
                  {calc ? formatCurrency(calc.main.cpa, currency) : '—'}
                </div>
                <div className="mt-1 text-[11px] text-zinc-400 tabular-nums">
                  {calc ? `Break-even CPA: ${formatCurrency(calc.main.breakEvenCpa, currency)}` : '—'}
                </div>
              </div>
            </div>

            {calc && (
              <div>
                <div className="mb-1.5 text-xs font-medium text-zinc-300">Revenue split</div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#121214]">
                  <div className="bg-zinc-500" style={{ width: `${calc.costBarPct}%` }} />
                  <div className="bg-purple-600" style={{ width: `${calc.adBarPct}%` }} />
                  <div className="bg-emerald-500" style={{ width: `${calc.profitBarPct}%` }} />
                </div>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-zinc-500" />
                    COGS
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-purple-600" />
                    Ad spend
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Contribution after ads
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading || !calc}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-purple-600 px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>{downloading ? 'Generating PDF...' : 'Download PDF Estimate'}</span>
              </button>

              <Link
                href={config.serviceSlug}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/[0.14] px-4 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600 hover:text-white"
              >
                <span>Need help managing?</span>
                <ArrowRight className="h-4 w-4 text-purple-600" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Spend Levels (0.7x / 1.0x / 1.5x at same efficiency) */}
      {calc && (
        <div>
          <div className="mb-3">
            <h4 className="font-heading text-lg font-medium text-white">
              Spend Levels (Same CPC &amp; CVR Assumptions)
            </h4>
            <p className="text-xs text-zinc-400">
              Linear budget illustrations at 0.7×, 1.0×, and 1.5× spend. Real campaigns may see higher CPC at larger spend.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {calc.scenarios.map((sc) => (
              <div
                key={sc.id}
                className={`rounded-2xl border p-5 ${
                  sc.id === 'recommended'
                    ? 'border-purple-600/60 bg-purple-600/[0.06]'
                    : 'border-white/[0.08] bg-[#121214]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-base font-medium text-white">{sc.label}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{sc.note}</p>
                <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Ad budget</span>
                    <span className="font-mono font-medium text-white tabular-nums">{sc.budgetFormatted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Est. revenue</span>
                    <span className="font-mono font-medium text-white tabular-nums">{sc.revenueFormatted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Contribution after ads</span>
                    <span className="font-mono font-semibold text-emerald-400 tabular-nums">{sc.profitFormatted}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
