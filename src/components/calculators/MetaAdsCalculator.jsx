'use client'

import { useId, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  COUNTRIES,
  INDUSTRIES,
  OBJECTIVES,
  PLACEMENTS,
  COMPETITION_LEVELS,
  SEASONS,
  CURRENCIES,
  ASSUMPTIONS_META,
} from '@/data/calculators/metaAdsData'
import {
  FX_ASSUMPTION_DATE,
  validateMoney,
  validateMargin,
  validatePercent,
  validateDays,
  parseInputNumber,
  reverseBudget,
  funnelProjection,
  convertCurrency,
  getUsdRate,
  formatCurrency,
  formatCurrencyPdf,
  formatNumber,
  formatPercent,
} from '@/lib/calculators/metrics'
import {
  ArrowRight,
  Download,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  AlertCircle,
  Check,
} from 'lucide-react'
import { MetricHelp } from './MetricExplainer'
import PosterButton from '@/components/home/PosterButton'

const STEPS = [
  { id: 1, label: 'Market & Industry' },
  { id: 2, label: 'Campaign Setup' },
  { id: 3, label: 'Goal & Margin' },
  { id: 4, label: 'Assumptions Override' },
  { id: 5, label: 'Forecast' },
]

export default function MetaAdsCalculator() {
  const uid = useId()
  const [step, setStep] = useState(1)

  // Step 1
  const [countryId, setCountryId] = useState('BD')
  const [currency, setCurrency] = useState('BDT')
  const [fxBdtPerUsd, setFxBdtPerUsd] = useState('118')
  const [industryId, setIndustryId] = useState('ecommerce')

  // Step 2
  const [objectiveId, setObjectiveId] = useState('sales')
  const [placementId, setPlacementId] = useState('auto')
  const [competitionId, setCompetitionId] = useState('medium')
  const [seasonId, setSeasonId] = useState('normal')

  // Step 3
  const [revenueGoal, setRevenueGoal] = useState('150000')
  const [targetResults, setTargetResults] = useState('100')
  const [aov, setAov] = useState('1800')
  const [profitMargin, setProfitMargin] = useState('35')
  const [days, setDays] = useState('30')

  // Step 4: Overrides & explicit retention
  const [cpmOverride, setCpmOverride] = useState('')
  const [ctrOverride, setCtrOverride] = useState('')
  const [cvrOverride, setCvrOverride] = useState('')
  const [retentionPct, setRetentionPct] = useState('94')
  const [freqOverride, setFreqOverride] = useState('')
  const [clientName, setClientName] = useState('')
  const [downloading, setDownloading] = useState(false)

  const fxRate = Number(fxBdtPerUsd) > 0 ? Number(fxBdtPerUsd) : 118
  const isRevenueObjective = objectiveId === 'sales'

  const convertMoneyFields = (fromCurr, toCurr) => {
    if (fromCurr === toCurr) return
    const conv = (raw) => {
      if (String(raw).trim() === '') return raw
      const num = Number(String(raw).replace(/,/g, ''))
      if (!Number.isFinite(num)) return raw
      const out = convertCurrency(num, fromCurr, toCurr, fxRate)
      if (out === null) return raw
      return toCurr === 'BDT' ? String(Math.round(out)) : String(Number(out.toFixed(2)))
    }
    setRevenueGoal((v) => conv(v))
    setAov((v) => conv(v))
    setCpmOverride((v) => conv(v))
  }

  const handleCountryChange = (nextCountryId) => {
    setCountryId(nextCountryId)
    const nextCountry = COUNTRIES.find((c) => c.id === nextCountryId)
    if (nextCountry && nextCountry.currency && nextCountry.currency !== currency) {
      convertMoneyFields(currency, nextCountry.currency)
      setCurrency(nextCountry.currency)
    }
  }

  const handleCurrencyChange = (nextCurrency) => {
    convertMoneyFields(currency, nextCurrency)
    setCurrency(nextCurrency)
  }

  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0]
  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0]
  const objective = OBJECTIVES.find((o) => o.id === objectiveId) ?? OBJECTIVES[0]
  const placement = PLACEMENTS.find((p) => p.id === placementId) ?? PLACEMENTS[0]
  const competition = COMPETITION_LEVELS.find((c) => c.id === competitionId) ?? COMPETITION_LEVELS[1]
  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0]

  // Validations
  const vGoal = isRevenueObjective
    ? validateMoney(revenueGoal, { allowZero: false, label: 'Target revenue' })
    : validateMoney(targetResults, { allowZero: false, label: `Target ${objective.conversionLabel}` })
  const vAov = isRevenueObjective
    ? validateMoney(aov, { allowZero: false, label: 'Average order value' })
    : { value: 1, error: null }
  const vMargin = isRevenueObjective ? validateMargin(profitMargin) : { value: 50, error: null }
  const vDays = validateDays(days)
  const vRetention = validatePercent(retentionPct, { min: 10, max: 100, allowZero: false, label: 'LP retention %' })
  const vCpmOv = cpmOverride.trim() === '' ? { value: null, error: null } : validateMoney(cpmOverride, { allowZero: false, label: 'Custom CPM' })
  const vCtrOv = ctrOverride.trim() === '' ? { value: null, error: null } : validatePercent(ctrOverride, { min: 0.05, max: 100, allowZero: false, label: 'Custom CTR' })
  const vCvrOv = cvrOverride.trim() === '' ? { value: null, error: null } : validatePercent(cvrOverride, { min: 0.05, max: 100, allowZero: false, label: 'Custom CVR' })
  const vFreqOv = freqOverride.trim() === '' ? { value: null, error: null } : (() => {
    const p = parseInputNumber(freqOverride)
    if (p.error || p.value <= 0) return { value: null, error: 'INVALID', message: 'Frequency must be > 0' }
    return p
  })()

  const hasError = Boolean(
    vGoal.error || vAov.error || vMargin.error || vDays.error || vRetention.error ||
    vCpmOv.error || vCtrOv.error || vCvrOv.error || vFreqOv.error
  )

  const baseCpmUsd =
    industry.cpm * country.cpmMultiplier * placement.cpmMult * competition.cpmMult * season.cpmMult
  const baseCpmInCurrency = baseCpmUsd * getUsdRate(currency, fxRate)
  const baseCtr = industry.ctr * objective.ctrMult
  const baseCvr = industry.cvr * objective.cvrMult
  const baseFreq = industry.freq

  const calc = useMemo(() => {
    if (hasError) return null

    const effectiveCpm = vCpmOv.value ?? baseCpmInCurrency
    const effectiveCtr = vCtrOv.value ?? baseCtr
    const effectiveCvr = vCvrOv.value ?? baseCvr
    const effectiveFreq = vFreqOv.value ?? baseFreq
    const retention = vRetention.value / 100

    const rev = reverseBudget({
      revenueGoal: isRevenueObjective ? vGoal.value : 0,
      targetResults: isRevenueObjective ? 0 : vGoal.value,
      aov: vAov.value,
      cpm: effectiveCpm,
      ctrPct: effectiveCtr,
      cvrPct: effectiveCvr,
      retention,
      days: vDays.value,
      isRevenueObjective,
    })
    if (rev.error) return null

    const mainRes = funnelProjection({
      budget: rev.value.recommendedBudget,
      cpm: effectiveCpm,
      ctrPct: effectiveCtr,
      cvrPct: effectiveCvr,
      retention,
      aov: vAov.value,
      marginPct: vMargin.value,
      frequency: effectiveFreq,
      isRevenueObjective,
    })
    if (mainRes.error) return null

    const main = mainRes.value

    const spendMultipliers = [
      { id: 'low', label: '0.7× Spend Level', mult: 0.7, note: '70% of target budget at the same CPM/CTR/CVR assumptions.' },
      { id: 'recommended', label: '1.0× Target Spend', mult: 1.0, note: 'Budget calibrated to reach your target goal.' },
      { id: 'high', label: '1.5× Spend Level', mult: 1.5, note: '150% spend holding efficiency constant (real scale can increase CPM).' },
    ]

    const scenarios = spendMultipliers.map((s) => {
      const f = funnelProjection({
        budget: main.budget * s.mult,
        cpm: effectiveCpm,
        ctrPct: effectiveCtr,
        cvrPct: effectiveCvr,
        retention,
        aov: vAov.value,
        marginPct: vMargin.value,
        frequency: effectiveFreq,
        isRevenueObjective,
      }).value
      return {
        id: s.id,
        label: s.label,
        note: s.note,
        ...f,
      }
    })

    const recommendations = []
    if (isRevenueObjective) {
      if (main.roas < main.breakEvenRoas) {
        recommendations.push(
          `Projected ROAS (${main.roas.toFixed(2)}x) is below your break-even ROAS (${main.breakEvenRoas.toFixed(2)}x). Improve creative CTR, raise AOV, or lift landing page CVR before scaling.`
        )
      } else {
        recommendations.push(
          `Projected ROAS (${main.roas.toFixed(2)}x) clears your break-even hurdle (${main.breakEvenRoas.toFixed(2)}x), leaving ${formatCurrency(main.contributionAfterAds, currency)} contribution after ads (before overhead).`
        )
      }
    } else {
      recommendations.push(
        `Estimated ${objective.costLabel} is ${formatCurrency(main.cpa, currency)} to deliver ~${formatNumber(main.conversions, 1)} ${objective.conversionLabel.toLowerCase()}.`
      )
    }
    recommendations.push(
      `Landing page retention is set to ${vRetention.value}%. Faster mobile page load times directly reduce your cost per ${objective.conversionLabel.toLowerCase()}.`
    )
    recommendations.push(
      `Replace the default CPM (${formatCurrency(effectiveCpm, currency)}), CTR (${effectiveCtr.toFixed(2)}%), and CVR (${effectiveCvr.toFixed(2)}%) with your real Meta Ads Manager data as soon as you have live spend.`
    )

    const summaryParagraph = isRevenueObjective
      ? `Based on the assumptions above for ${country.label} (${industry.label}), targeting ${formatCurrencyPdf(main.revenue, currency)} in sales at ${formatCurrencyPdf(vAov.value, currency)} AOV requires ~${formatNumber(main.conversions, 1)} ${objective.conversionLabel.toLowerCase()} and an estimated ${formatCurrencyPdf(main.budget, currency)} budget (${formatCurrencyPdf(rev.value.dailyBudget, currency)}/day) at ${main.roas.toFixed(2)}x ROAS.`
      : `Based on the assumptions above for ${country.label} (${industry.label}), targeting ${formatNumber(main.conversions, 1)} ${objective.conversionLabel.toLowerCase()} requires an estimated ${formatCurrencyPdf(main.budget, currency)} budget (${formatCurrencyPdf(rev.value.dailyBudget, currency)}/day) at ${formatCurrencyPdf(main.cpa, currency)} per result.`

    return {
      effectiveCpm,
      effectiveCtr,
      effectiveCvr,
      effectiveFreq,
      retentionPct: vRetention.value,
      recommendedBudget: rev.value.recommendedBudget,
      dailyBudget: rev.value.dailyBudget,
      main,
      scenarios,
      recommendations,
      summaryParagraph,
    }
  }, [
    hasError,
    vCpmOv.value,
    vCtrOv.value,
    vCvrOv.value,
    vFreqOv.value,
    vRetention.value,
    vGoal.value,
    vAov.value,
    vMargin.value,
    vDays.value,
    baseCpmInCurrency,
    baseCtr,
    baseCvr,
    baseFreq,
    isRevenueObjective,
    country.label,
    industry.label,
    objective.conversionLabel,
    objective.costLabel,
    currency,
  ])

  const maxLog = calc
    ? Math.log10(Math.max(calc.main.impressions, 1) + 1)
    : 1

  const handleDownloadPdf = async () => {
    if (!calc) return
    setDownloading(true)
    try {
      const { generateBrandedPdfReport } = await import('@/lib/pdf/generateBrandedReport')
      const summaryRows = isRevenueObjective
        ? [
            ['Recommended Budget', formatCurrencyPdf(calc.recommendedBudget, currency)],
            ['Daily Budget Pacing', `${formatCurrencyPdf(calc.dailyBudget, currency)} / day`],
            ['Projected Revenue', formatCurrencyPdf(calc.main.revenue, currency)],
            ['Projected ROAS', `${calc.main.roas.toFixed(2)}x`],
            ['Break-Even ROAS', `${calc.main.breakEvenRoas.toFixed(2)}x`],
            [`Estimated ${objective.costLabel}`, formatCurrencyPdf(calc.main.cpa, currency)],
            ['Contribution After Ads (Before Overhead)', formatCurrencyPdf(calc.main.contributionAfterAds, currency)],
          ]
        : [
            ['Recommended Budget', formatCurrencyPdf(calc.recommendedBudget, currency)],
            ['Daily Budget Pacing', `${formatCurrencyPdf(calc.dailyBudget, currency)} / day`],
            [`Target ${objective.conversionLabel}`, formatNumber(calc.main.conversions, 1)],
            [`Estimated ${objective.costLabel}`, formatCurrencyPdf(calc.main.cpa, currency)],
            ['Estimated CPC', formatCurrencyPdf(calc.main.effectiveCpc, currency)],
          ]

      await generateBrandedPdfReport({
        reportTitle: `Meta Ads Estimate (${objective.label})`,
        platformName: 'Meta Ads (Facebook & Instagram)',
        clientName: clientName || 'Confidential Client',
        preparedBy: 'Frame Cipher Media Team',
        currency,
        country: country.label,
        industry: industry.label,
        fxRateNote: `FX assumption (${FX_ASSUMPTION_DATE}): 1 USD = ${fxRate} BDT (editable)`,
        inputsRows: [
          ['Objective', objective.label],
          ['Placement', placement.label],
          [isRevenueObjective ? 'Target Revenue' : `Target ${objective.conversionLabel}`, isRevenueObjective ? formatCurrencyPdf(vGoal.value, currency) : formatNumber(vGoal.value)],
          ...(isRevenueObjective
            ? [
                ['Average Order Value (AOV)', formatCurrencyPdf(vAov.value, currency)],
                ['Gross Margin (after COGS)', `${vMargin.value}%`],
              ]
            : []),
          ['Campaign Duration', `${vDays.value} days`],
          ['Effective CPM (assumption/override)', formatCurrencyPdf(calc.effectiveCpm, currency)],
          ['Effective CTR', `${calc.effectiveCtr.toFixed(2)}%`],
          ['Effective CVR', `${calc.effectiveCvr.toFixed(2)}%`],
          ['Landing Page Retention', `${calc.retentionPct}%`],
        ],
        assumptionsList: [
          ASSUMPTIONS_META.label,
          'Spend levels (0.7× / 1.0× / 1.5×) hold CPM, CTR, and CVR constant.',
          'Contribution after ads excludes shipping, payment fees, returns, and overhead unless included in margin.',
        ],
        summaryRows,
        funnelRows: [
          ['Ad Impressions', formatNumber(calc.main.impressions)],
          ['Estimated Reach', formatNumber(calc.main.reach)],
          ['Link Clicks', formatNumber(calc.main.clicks)],
          ['Landing Page Visits', formatNumber(calc.main.landingPageVisits)],
          [objective.conversionLabel, formatNumber(calc.main.conversions, 1)],
        ],
        scenarios: calc.scenarios.map((sc) => ({
          label: sc.label,
          budgetFormatted: formatCurrencyPdf(sc.budget, currency),
          conversions: formatNumber(sc.conversions, 1),
          revenueFormatted: isRevenueObjective ? formatCurrencyPdf(sc.revenue, currency) : null,
          roas: isRevenueObjective ? sc.roas.toFixed(2) : null,
          profitFormatted: isRevenueObjective ? formatCurrencyPdf(sc.contributionAfterAds, currency) : null,
          cpaFormatted: formatCurrencyPdf(sc.cpa, currency),
        })),
        recommendations: calc.recommendations,
        summaryParagraph: calc.summaryParagraph,
      })
    } finally {
      setDownloading(false)
    }
  }

  const isProfitable =
    calc && isRevenueObjective
      ? calc.main.contributionAfterAds >= 0 && calc.main.roas >= calc.main.breakEvenRoas
      : true
  const isTight =
    calc && isRevenueObjective && isProfitable && calc.main.roas < calc.main.breakEvenRoas * 1.25

  return (
    <div className="w-full min-w-0 max-w-full rounded-2xl border border-white/[0.1] bg-[#121214] p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] space-y-8">
      {/* Interactive Pill Stepper */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-white/[0.08] pb-5 no-scrollbar" role="tablist" aria-label="Meta Ads calculator steps">
        {STEPS.map((s) => {
          const isActive = s.id === step
          const isDone = s.id < step
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setStep(s.id)}
              className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                isActive
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : isDone
                    ? 'border-purple-600/40 bg-purple-600/10 text-purple-300 hover:border-purple-600/70'
                    : 'border-white/[0.08] bg-[#18181B] text-zinc-400 hover:border-white/[0.18] hover:text-white'
              }`}
            >
              <span className="font-mono text-[11px] tabular-nums">0{s.id}</span>
              <span>{s.label}</span>
            </button>
          )
        })}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              Where Are You Advertising &amp; In What Industry?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {ASSUMPTIONS_META.label} (updated {ASSUMPTIONS_META.updatedAt}).
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-country`} className="block text-sm font-medium text-white">
                Target Country
              </label>
              <select
                id={`${uid}-country`}
                value={countryId}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#18181B] text-white">
                    {c.label} ({c.currency})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-currency`} className="block text-sm font-medium text-white">
                Currency (auto-converts inputs)
              </label>
              <select
                id={`${uid}-currency`}
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {Object.entries(CURRENCIES).map(([k, v]) => (
                  <option key={k} value={k} className="bg-[#18181B] text-white">
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-industry`} className="block text-sm font-medium text-white">
                Industry Vertical
              </label>
              <select
                id={`${uid}-industry`}
                value={industryId}
                onChange={(e) => setIndustryId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {INDUSTRIES.map((i) => (
                  <option key={i.id} value={i.id} className="bg-[#18181B] text-white">
                    {i.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <label htmlFor={`${uid}-fx`} className="flex items-center gap-2">
              <span>Editable FX assumption ({FX_ASSUMPTION_DATE}): 1 USD =</span>
              <input
                id={`${uid}-fx`}
                type="number"
                min="1"
                value={fxBdtPerUsd}
                onChange={(e) => setFxBdtPerUsd(e.target.value)}
                className="h-8 w-20 rounded-lg border border-white/[0.12] bg-[#18181B] px-2 font-mono text-xs text-white tabular-nums focus:border-purple-600 focus:outline-none"
              />
              <span>BDT</span>
            </label>
          </div>

          {/* Planning Assumptions Reference */}
          <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
            <div className="text-xs font-medium text-zinc-400">
              {industry.label} — Planning assumptions (edit with your account data in Step 4)
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Starting CPM ({currency})</span>
                  <MetricHelp metricKey="CPM" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                  {formatCurrency(baseCpmInCurrency, currency)}
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Starting CTR</span>
                  <MetricHelp metricKey="CTR" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">{baseCtr.toFixed(2)}%</p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Starting CVR</span>
                  <MetricHelp metricKey="CVR" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">{baseCvr.toFixed(2)}%</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 cursor-pointer sm:w-auto"
            >
              <span>Continue to Campaign Setup</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              Campaign Objective &amp; Placement Surface
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Non-sales objectives (Leads, Traffic, Engagement, App Installs, Awareness) automatically switch to cost-per-result math instead of revenue/ROAS.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-obj`} className="block text-sm font-medium text-white">Campaign Objective</label>
              <select
                id={`${uid}-obj`}
                value={objectiveId}
                onChange={(e) => setObjectiveId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {OBJECTIVES.map((o) => (
                  <option key={o.id} value={o.id} className="bg-[#18181B] text-white">
                    {o.label}: {o.note}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-place`} className="block text-sm font-medium text-white">Placement Strategy</label>
              <select
                id={`${uid}-place`}
                value={placementId}
                onChange={(e) => setPlacementId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {PLACEMENTS.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#18181B] text-white">
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-comp`} className="block text-sm font-medium text-white">Market Competition Level</label>
              <select
                id={`${uid}-comp`}
                value={competitionId}
                onChange={(e) => setCompetitionId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {COMPETITION_LEVELS.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#18181B] text-white">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-season`} className="block text-sm font-medium text-white">Seasonality / Auction Load</label>
              <select
                id={`${uid}-season`}
                value={seasonId}
                onChange={(e) => setSeasonId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {SEASONS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-[#18181B] text-white">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 hover:border-white/[0.28] hover:text-white cursor-pointer sm:w-auto"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white hover:bg-purple-700 cursor-pointer sm:w-auto"
            >
              <span>Continue to Goals</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              {isRevenueObjective ? 'Revenue Goal & Profit Margin' : `Target ${objective.conversionLabel} & Duration`}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {isRevenueObjective
                ? 'Gross margin % after product cost (COGS). Shipping, fees, and returns are separate inputs in Advanced.'
                : `For ${objective.label}, we compute required ad budget and cost per ${objective.conversionLabel.toLowerCase()} without inventing AOV/ROAS.`}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {isRevenueObjective ? (
              <>
                <div>
                  <label htmlFor={`${uid}-rev`} className="block text-sm font-medium text-white">
                    Target Revenue ({currency})
                  </label>
                  <input
                    id={`${uid}-rev`}
                    type="number"
                    min="1"
                    value={revenueGoal}
                    onChange={(e) => setRevenueGoal(e.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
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
                    className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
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
                    value={profitMargin}
                    onChange={(e) => setProfitMargin(e.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
                  />
                  {vMargin.error && <p className="mt-1 text-xs text-rose-400">{vMargin.message}</p>}
                </div>
              </>
            ) : (
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-results`} className="block text-sm font-medium text-white">
                  Target {objective.conversionLabel}
                </label>
                <input
                  id={`${uid}-results`}
                  type="number"
                  min="1"
                  value={targetResults}
                  onChange={(e) => setTargetResults(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
                />
                {vGoal.error && <p className="mt-1 text-xs text-rose-400">{vGoal.message}</p>}
              </div>
            )}

            <div>
              <label htmlFor={`${uid}-days`} className="block text-sm font-medium text-white">
                Duration (Days)
              </label>
              <input
                id={`${uid}-days`}
                type="number"
                min="1"
                max="366"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
              />
              {vDays.error && <p className="mt-1 text-xs text-rose-400">{vDays.message}</p>}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 hover:border-white/[0.28] hover:text-white cursor-pointer sm:w-auto"
            >
              Back
            </button>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 hover:border-white/[0.28] hover:text-white cursor-pointer sm:w-auto"
              >
                Edit Assumptions
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white hover:bg-purple-700 cursor-pointer sm:w-auto"
              >
                <span>View Forecast</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              Planning Assumptions — Edit With Your Account Data
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Leave blank to use starting assumptions, or enter real numbers from Meta Ads Manager.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-cpm`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Custom CPM ({currency})</span>
                <MetricHelp metricKey="CPM" />
              </label>
              <input
                id={`${uid}-cpm`}
                type="number"
                step="any"
                placeholder={`Assumption: ${formatCurrency(baseCpmInCurrency, currency)}`}
                value={cpmOverride}
                onChange={(e) => setCpmOverride(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none focus:border-purple-600"
              />
              {vCpmOv.error && <p className="mt-1 text-xs text-rose-400">{vCpmOv.message}</p>}
            </div>

            <div>
              <label htmlFor={`${uid}-ctr`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Custom CTR (%)</span>
                <MetricHelp metricKey="CTR" />
              </label>
              <input
                id={`${uid}-ctr`}
                type="number"
                step="0.1"
                placeholder={`Assumption: ${baseCtr.toFixed(2)}%`}
                value={ctrOverride}
                onChange={(e) => setCtrOverride(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none focus:border-purple-600"
              />
              {vCtrOv.error && <p className="mt-1 text-xs text-rose-400">{vCtrOv.message}</p>}
            </div>

            <div>
              <label htmlFor={`${uid}-cvr`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Custom CVR (%)</span>
                <MetricHelp metricKey="CVR" />
              </label>
              <input
                id={`${uid}-cvr`}
                type="number"
                step="0.1"
                placeholder={`Assumption: ${baseCvr.toFixed(2)}%`}
                value={cvrOverride}
                onChange={(e) => setCvrOverride(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none focus:border-purple-600"
              />
              {vCvrOv.error && <p className="mt-1 text-xs text-rose-400">{vCvrOv.message}</p>}
            </div>

            <div>
              <label htmlFor={`${uid}-ret`} className="block text-sm font-medium text-white">
                Landing Page Retention (%)
              </label>
              <input
                id={`${uid}-ret`}
                type="number"
                min="10"
                max="100"
                value={retentionPct}
                onChange={(e) => setRetentionPct(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
              />
              {vRetention.error ? (
                <p className="mt-1 text-xs text-rose-400">{vRetention.message}</p>
              ) : (
                <p className="mt-1 text-xs text-zinc-400">Clicks that finish loading your page (set 100% for no drop-off).</p>
              )}
            </div>

            <div>
              <label htmlFor={`${uid}-freq`} className="block text-sm font-medium text-white">
                Custom Frequency
              </label>
              <input
                id={`${uid}-freq`}
                type="number"
                step="0.1"
                placeholder={`Assumption: ${baseFreq.toFixed(1)}`}
                value={freqOverride}
                onChange={(e) => setFreqOverride(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none focus:border-purple-600"
              />
              {vFreqOv.error && <p className="mt-1 text-xs text-rose-400">{vFreqOv.message}</p>}
            </div>

            <div>
              <label htmlFor={`${uid}-client`} className="block text-sm font-medium text-white">
                Client / Brand Name (PDF)
              </label>
              <input
                id={`${uid}-client`}
                type="text"
                placeholder="Optional — shown on PDF"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-purple-600"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 hover:border-white/[0.28] hover:text-white cursor-pointer sm:w-auto"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white hover:bg-purple-700 cursor-pointer sm:w-auto"
            >
              <span>View Forecast</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5 */}
      {step === 5 && (
        <div aria-live="polite" className="space-y-8">
          <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-heading text-2xl font-medium tracking-tight text-white md:text-3xl">
                Meta Ads Planning Estimate
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {country.label} ({currency}) · {industry.label} · {objective.label} ({days} days)
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] bg-[#18181B] px-4 text-xs font-medium text-zinc-200 hover:border-white/[0.28] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Adjust Inputs</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading || !calc}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-purple-600 px-5 text-xs font-semibold text-white hover:bg-purple-700 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{downloading ? 'Compiling PDF...' : 'Export PDF Estimate'}</span>
              </button>
            </div>
          </div>

          {!calc ? (
            <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-zinc-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
              <div>
                <strong className="font-semibold text-white">Invalid input values.</strong> Go back to Step 3 or Step 4 and fix the highlighted fields.
              </div>
            </div>
          ) : (
            <>
              {isRevenueObjective && (
                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 ${
                    !isProfitable
                      ? 'border-rose-500/30 bg-rose-500/10'
                      : isTight
                        ? 'border-amber-500/30 bg-amber-500/10'
                        : 'border-emerald-500/30 bg-emerald-500/10'
                  }`}
                >
                  {isProfitable && !isTight ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className={`mt-0.5 h-5 w-5 shrink-0 ${isTight ? 'text-amber-400' : 'text-rose-400'}`} />
                  )}
                  <div className="text-sm leading-relaxed text-zinc-200">
                    <strong className="font-semibold text-white">
                      {!isProfitable
                        ? 'Unprofitable at current assumptions: '
                        : isTight
                          ? 'Profitable with a tight buffer: '
                          : 'Positive contribution projected: '}
                    </strong>
                    {!isProfitable
                      ? `Projected ROAS (${calc.main.roas.toFixed(2)}x) is below break-even (${calc.main.breakEvenRoas.toFixed(2)}x).`
                      : `Projected contribution after ads is ${formatCurrency(calc.main.contributionAfterAds, currency)} (before overhead) at ${calc.main.roas.toFixed(2)}x ROAS.`}
                  </div>
                </div>
              )}

              {/* Primary KPI Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                  <div className="text-xs font-medium text-zinc-400">Recommended Budget</div>
                  <div className="mt-2 font-heading text-2xl font-semibold text-white tabular-nums md:text-3xl">
                    {formatCurrency(calc.recommendedBudget, currency)}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400 tabular-nums">
                    {formatCurrency(calc.dailyBudget, currency)} / day
                  </div>
                </div>

                {isRevenueObjective ? (
                  <>
                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <div className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                        <span>Projected ROAS</span>
                        <MetricHelp metricKey="ROAS" />
                      </div>
                      <div className="mt-2 font-heading text-2xl font-semibold text-purple-400 tabular-nums md:text-3xl">
                        {calc.main.roas.toFixed(2)}x
                      </div>
                      <div className="mt-1 text-xs text-zinc-400 tabular-nums">
                        Break-even: <span className="text-amber-400">{calc.main.breakEvenRoas.toFixed(2)}x</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <div className="text-xs font-medium text-zinc-400">Contribution After Ads</div>
                      <div
                        className={`mt-2 font-heading text-2xl font-semibold tabular-nums md:text-3xl ${
                          calc.main.contributionAfterAds >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {formatCurrency(calc.main.contributionAfterAds, currency)}
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">Before fixed overhead</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <div className="text-xs font-medium text-zinc-400">Expected {objective.conversionLabel}</div>
                      <div className="mt-2 font-heading text-2xl font-semibold text-emerald-400 tabular-nums md:text-3xl">
                        {formatNumber(calc.main.conversions, 1)}
                      </div>
                      <div className="mt-1 text-xs text-zinc-400 tabular-nums">
                        From {formatNumber(calc.main.clicks)} clicks
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <div className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                        <span>Estimated CPC</span>
                        <MetricHelp metricKey="CPC" />
                      </div>
                      <div className="mt-2 font-heading text-2xl font-semibold text-purple-400 tabular-nums md:text-3xl">
                        {formatCurrency(calc.main.effectiveCpc, currency)}
                      </div>
                      <div className="mt-1 text-xs text-zinc-400 tabular-nums">
                        CTR: {formatPercent(calc.effectiveCtr, 2)}
                      </div>
                    </div>
                  </>
                )}

                <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                  <div className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                    <span>Cost Per {objective.conversionLabel}</span>
                    <MetricHelp metricKey="CPA" />
                  </div>
                  <div className="mt-2 font-heading text-2xl font-semibold text-white tabular-nums md:text-3xl">
                    {formatCurrency(calc.main.cpa, currency)}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400 tabular-nums">
                    {isRevenueObjective ? `Break-even CPA: ${formatCurrency(calc.main.breakEvenCpa, currency)}` : `CVR: ${formatPercent(calc.effectiveCvr, 2)}`}
                  </div>
                </div>
              </div>

              {/* Funnel Bar */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6">
                <div className="flex flex-col gap-1 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-heading text-lg font-medium text-white">Funnel Volume Projection</h4>
                    <p className="text-xs text-zinc-400">From impressions down to expected {objective.conversionLabel.toLowerCase()}.</p>
                  </div>
                  <span className="font-mono text-xs text-purple-400">{calc.retentionPct}% LP retention</span>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    { label: 'Ad Impressions', val: calc.main.impressions, display: formatNumber(calc.main.impressions), color: 'bg-zinc-500' },
                    { label: 'Estimated Reach', val: calc.main.reach, display: formatNumber(calc.main.reach), color: 'bg-zinc-400' },
                    { label: 'Link Clicks', val: calc.main.clicks, display: formatNumber(calc.main.clicks), color: 'bg-purple-600' },
                    { label: 'Landing Page Visits', val: calc.main.landingPageVisits, display: formatNumber(calc.main.landingPageVisits), color: 'bg-purple-500' },
                    { label: `Expected ${objective.conversionLabel}`, val: calc.main.conversions, display: formatNumber(calc.main.conversions, 1), color: 'bg-emerald-500' },
                  ].map((item) => {
                    const logVal = Math.log10(Math.max(item.val, 1) + 1)
                    const widthPct = Math.max(10, Math.min(100, (logVal / maxLog) * 100))
                    return (
                      <div key={item.label}>
                        <div className="mb-1.5 flex items-baseline justify-between text-sm">
                          <span className="text-zinc-300">{item.label}</span>
                          <span className="font-mono font-semibold text-white tabular-nums">{item.display}</span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#121214]">
                          <div className={`h-full rounded-full ${item.color}`} style={{ width: `${widthPct}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Spend Levels */}
              <div>
                <div className="mb-4">
                  <h4 className="font-heading text-xl font-medium text-white">Spend Levels (Same Efficiency Assumptions)</h4>
                  <p className="mt-1 text-xs text-zinc-400">
                    Illustrative 0.7×, 1.0×, and 1.5× budget tiers holding CPM, CTR, and CVR constant.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {calc.scenarios.map((sc) => {
                    const isTarget = sc.id === 'recommended'
                    return (
                      <div
                        key={sc.id}
                        className={`flex flex-col justify-between rounded-2xl border p-6 ${
                          isTarget ? 'border-purple-600/60 bg-purple-600/[0.06]' : 'border-white/[0.08] bg-[#18181B]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-heading text-base font-medium text-white">{sc.label}</span>
                          </div>
                          <div className="mt-3 font-heading text-2xl font-semibold text-white tabular-nums">
                            {formatCurrency(sc.budget, currency)}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-zinc-400">{sc.note}</p>

                          <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-sm">
                            <div className="flex justify-between">
                              <span className="text-zinc-400">{objective.conversionLabel}</span>
                              <span className="font-mono font-medium text-white tabular-nums">{formatNumber(sc.conversions, 1)}</span>
                            </div>
                            {isRevenueObjective ? (
                              <>
                                <div className="flex justify-between">
                                  <span className="text-zinc-400">Revenue</span>
                                  <span className="font-mono font-medium text-white tabular-nums">{formatCurrency(sc.revenue, currency)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-zinc-400">ROAS</span>
                                  <span className="font-mono font-medium text-purple-400 tabular-nums">{sc.roas.toFixed(2)}x</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-zinc-400">Contribution</span>
                                  <span className={`font-mono font-semibold tabular-nums ${sc.contributionAfterAds >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {formatCurrency(sc.contributionAfterAds, currency)}
                                  </span>
                                </div>
                              </>
                            ) : (
                              <div className="flex justify-between">
                                <span className="text-zinc-400">{objective.costLabel}</span>
                                <span className="font-mono font-medium text-purple-400 tabular-nums">{formatCurrency(sc.cpa, currency)}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-6 pt-2">
                          <Link
                            href={`/contact?plan=${sc.id}&budget=${Math.round(sc.budget)}&platform=meta`}
                            className={`flex min-h-[44px] w-full items-center justify-center rounded-full text-sm font-medium transition-colors duration-200 ${
                              isTarget
                                ? 'bg-purple-600 text-white hover:bg-purple-700'
                                : 'border border-white/[0.14] bg-white/[0.03] text-zinc-200 hover:border-purple-600 hover:text-white'
                            }`}
                          >
                            Discuss This Budget
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Diagnostics */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6">
                <h4 className="font-heading text-lg font-medium text-white">Diagnostic Notes</h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {calc.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#121214] p-4 text-sm leading-relaxed text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service CTA */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-xl">
                    <h4 className="font-heading text-xl font-medium text-white md:text-2xl">
                      Ready to Turn This Model into Real Revenue?
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      Frame Cipher runs full-funnel Meta advertising sprints: creative direction, pixel &amp; CAPI setup, testing matrices, and weekly profit reporting.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <PosterButton href="/services/paid-advertising/meta-ads" variant="primary" className="h-[48px]">
                      Explore Meta Ads Service
                    </PosterButton>
                    <PosterButton href="/services/paid-advertising" variant="outline" className="h-[48px]">
                      All Paid Media
                    </PosterButton>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
