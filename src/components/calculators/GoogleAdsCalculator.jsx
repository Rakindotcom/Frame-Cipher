'use client'

import { useId, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  COUNTRIES,
  INDUSTRIES,
  OBJECTIVES,
  AD_FORMATS,
  PLACEMENTS,
  BID_STRATEGIES,
  COMPETITION_LEVELS,
  SEASONS,
  CURRENCIES,
  ASSUMPTIONS_META,
} from '@/data/calculators/googleAdsData'
import {
  FX_ASSUMPTION_DATE,
  validateMoney,
  validateMargin,
  validatePercent,
  validateDays,
  validateQualityScore,
  reverseBudget,
  funnelProjection,
  impressionShare,
  secondPriceActualCpc,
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
  AlertCircle,
  RotateCcw,
  Check,
} from 'lucide-react'
import { MetricHelp } from './MetricExplainer'
import PosterButton from '@/components/home/PosterButton'

const STEPS = [
  { id: 1, label: 'Market & Industry' },
  { id: 2, label: 'Campaign Engine' },
  { id: 3, label: 'Goal & Margin' },
  { id: 4, label: 'Assumptions & QS' },
  { id: 5, label: 'Forecast' },
]

export default function GoogleAdsCalculator() {
  const uid = useId()
  const [step, setStep] = useState(1)

  const [countryId, setCountryId] = useState('BD')
  const [currency, setCurrency] = useState('BDT')
  const [fxBdtPerUsd, setFxBdtPerUsd] = useState('118')
  const [industryId, setIndustryId] = useState('ecommerce')

  const [adFormatId, setAdFormatId] = useState('search')
  const [placementId, setPlacementId] = useState('phrase')
  const [bidStrategyId, setBidStrategyId] = useState('max-conversions')
  const [objectiveId, setObjectiveId] = useState('sales')
  const [competitionId, setCompetitionId] = useState('medium')
  const [seasonId, setSeasonId] = useState('normal')

  const [revenueGoal, setRevenueGoal] = useState('150000')
  const [targetResults, setTargetResults] = useState('80')
  const [aov, setAov] = useState('1800')
  const [profitMargin, setProfitMargin] = useState('35')
  const [days, setDays] = useState('30')

  // Step 4: Overrides + optional user-entered eligible search volume + educational second-price explainer
  const [cpcOverride, setCpcOverride] = useState('')
  const [ctrOverride, setCtrOverride] = useState('')
  const [cvrOverride, setCvrOverride] = useState('')
  const [retentionPct, setRetentionPct] = useState('100')
  const [eligibleImpressions, setEligibleImpressions] = useState('')
  const [competitorAdRank, setCompetitorAdRank] = useState('16')
  const [yourQualityScore, setYourQualityScore] = useState('8')
  const [clientName, setClientName] = useState('')
  const [downloading, setDownloading] = useState(false)

  const fxRate = Number(fxBdtPerUsd) > 0 ? Number(fxBdtPerUsd) : 118
  const isSearch = adFormatId === 'search' || adFormatId === 'shopping'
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
    setCpcOverride((v) => conv(v))
  }

  const handleCountryChange = (nextId) => {
    setCountryId(nextId)
    const nextC = COUNTRIES.find((c) => c.id === nextId)
    if (nextC && nextC.currency && nextC.currency !== currency) {
      convertMoneyFields(currency, nextC.currency)
      setCurrency(nextC.currency)
    }
  }

  const handleCurrencyChange = (nextCurr) => {
    convertMoneyFields(currency, nextCurr)
    setCurrency(nextCurr)
  }

  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0]
  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0]
  const adFormat = AD_FORMATS.find((f) => f.id === adFormatId) ?? AD_FORMATS[0]
  const placement = PLACEMENTS.find((p) => p.id === placementId) ?? PLACEMENTS[1]
  const bidStrategy = BID_STRATEGIES.find((b) => b.id === bidStrategyId) ?? BID_STRATEGIES[0]
  const objective = OBJECTIVES.find((o) => o.id === objectiveId) ?? OBJECTIVES[0]
  const competition = COMPETITION_LEVELS.find((c) => c.id === competitionId) ?? COMPETITION_LEVELS[1]
  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0]

  const vGoal = isRevenueObjective
    ? validateMoney(revenueGoal, { allowZero: false, label: 'Target revenue' })
    : validateMoney(targetResults, { allowZero: false, label: `Target ${objective.conversionLabel}` })
  const vAov = isRevenueObjective
    ? validateMoney(aov, { allowZero: false, label: 'Average order value' })
    : { value: 1, error: null }
  const vMargin = isRevenueObjective ? validateMargin(profitMargin) : { value: 50, error: null }
  const vDays = validateDays(days)
  const vRetention = validatePercent(retentionPct, { min: 10, max: 100, allowZero: false, label: 'LP retention %' })
  const vCpcOv = cpcOverride.trim() === '' ? { value: null, error: null } : validateMoney(cpcOverride, { allowZero: false, label: 'Custom CPC' })
  const vCtrOv = ctrOverride.trim() === '' ? { value: null, error: null } : validatePercent(ctrOverride, { min: 0.05, max: 100, allowZero: false, label: 'Custom CTR' })
  const vCvrOv = cvrOverride.trim() === '' ? { value: null, error: null } : validatePercent(cvrOverride, { min: 0.05, max: 100, allowZero: false, label: 'Custom CVR' })
  const vEligible = eligibleImpressions.trim() === '' ? { value: null, error: null } : validateMoney(eligibleImpressions, { allowZero: false, label: 'Eligible impressions' })
  const vRank = validateMoney(competitorAdRank, { allowZero: true, label: 'Competitor Ad Rank' })
  const vQs = validateQualityScore(yourQualityScore)

  const hasError = Boolean(
    vGoal.error || vAov.error || vMargin.error || vDays.error || vRetention.error ||
    vCpcOv.error || vCtrOv.error || vCvrOv.error || vEligible.error
  )

  const baseCpcUsd =
    industry.cpc *
    country.cpcMultiplier *
    objective.cpcMult *
    adFormat.cpcMult *
    (adFormatId === 'search' ? placement.cpcMult : 1) *
    bidStrategy.cpcMult *
    competition.cpcMult *
    season.cpcMult
  const baseCpcInCurrency = baseCpcUsd * getUsdRate(currency, fxRate)
  const baseCtr = industry.ctr * objective.ctrMult * adFormat.ctrMult * (adFormatId === 'search' ? placement.ctrMult : 1)
  const baseCvr = industry.cvr * objective.cvrMult * adFormat.cvrMult * (adFormatId === 'search' ? placement.cvrMult : 1)

  const secondPriceDemo =
    !vRank.error && !vQs.error ? secondPriceActualCpc(vRank.value, vQs.value).value : null

  const calc = useMemo(() => {
    if (hasError) return null

    const effectiveCpc = vCpcOv.value ?? baseCpcInCurrency
    const effectiveCtr = vCtrOv.value ?? baseCtr
    const effectiveCvr = vCvrOv.value ?? baseCvr
    const retention = vRetention.value / 100

    const rev = reverseBudget({
      revenueGoal: isRevenueObjective ? vGoal.value : 0,
      targetResults: isRevenueObjective ? 0 : vGoal.value,
      aov: vAov.value,
      cpc: effectiveCpc,
      ctrPct: effectiveCtr,
      cvrPct: effectiveCvr,
      retention,
      days: vDays.value,
      isRevenueObjective,
    })
    if (rev.error) return null

    const mainRes = funnelProjection({
      budget: rev.value.recommendedBudget,
      cpc: effectiveCpc,
      ctrPct: effectiveCtr,
      cvrPct: effectiveCvr,
      retention,
      aov: vAov.value,
      marginPct: vMargin.value,
      isRevenueObjective,
    })
    if (mainRes.error) return null

    const main = mainRes.value

    // Impression Share ONLY when Search/Shopping AND user explicitly enters eligible impressions
    const measuredIS =
      isSearch && vEligible.value !== null
        ? impressionShare(main.impressions, vEligible.value).value
        : null

    const spendMultipliers = [
      { id: 'low', label: '0.7× Spend Level', mult: 0.7, note: '70% of target spend at the same CPC/CVR assumptions.' },
      { id: 'recommended', label: '1.0× Target Spend', mult: 1.0, note: 'Budget calibrated to reach your target goal.' },
      { id: 'high', label: '1.5× Spend Level', mult: 1.5, note: '150% spend holding CPC constant (real auctions may raise CPC at higher volume).' },
    ]

    const scenarios = spendMultipliers.map((s) => {
      const f = funnelProjection({
        budget: main.budget * s.mult,
        cpc: effectiveCpc,
        ctrPct: effectiveCtr,
        cvrPct: effectiveCvr,
        retention,
        aov: vAov.value,
        marginPct: vMargin.value,
        isRevenueObjective,
      }).value
      return { id: s.id, label: s.label, note: s.note, ...f }
    })

    const recommendations = []
    if (isRevenueObjective) {
      if (main.roas < main.breakEvenRoas) {
        recommendations.push(
          `Projected ROAS (${main.roas.toFixed(2)}x) is below your break-even ROAS (${main.breakEvenRoas.toFixed(2)}x). Tighten keyword match types, add negative keywords, or improve landing page conversion.`
        )
      } else {
        recommendations.push(
          `Projected ROAS (${main.roas.toFixed(2)}x) exceeds break-even (${main.breakEvenRoas.toFixed(2)}x), yielding ${formatCurrency(main.contributionAfterAds, currency)} contribution after ads (before overhead).`
        )
      }
    } else {
      recommendations.push(
        `Estimated ${objective.costLabel} is ${formatCurrency(main.cpa, currency)} for ~${formatNumber(main.conversions, 1)} ${objective.conversionLabel.toLowerCase()}.`
      )
    }
    if (isSearch && measuredIS !== null) {
      recommendations.push(
        `At ${formatNumber(vEligible.value)} user-entered eligible search impressions, your planned impressions (${formatNumber(main.impressions)}) cover ~${formatPercent(measuredIS, 1)} of eligible demand.`
      )
    } else if (isSearch) {
      recommendations.push(
        `Enter your Keyword Planner eligible monthly impressions in Step 4 to calculate Search Impression Share honestly.`
      )
    }
    recommendations.push(
      `Replace the starting CPC (${formatCurrency(effectiveCpc, currency)}), CTR (${effectiveCtr.toFixed(2)}%), and CVR (${effectiveCvr.toFixed(2)}%) with your real Google Ads account data.`
    )

    const summaryParagraph = isRevenueObjective
      ? `Based on the assumptions above for ${country.label} (${adFormat.label}), reaching ${formatCurrencyPdf(main.revenue, currency)} requires ~${formatNumber(main.clicks)} clicks and an estimated ${formatCurrencyPdf(main.budget, currency)} budget (${formatCurrencyPdf(rev.value.dailyBudget, currency)}/day) at ${main.roas.toFixed(2)}x ROAS.`
      : `Based on the assumptions above for ${country.label} (${adFormat.label}), reaching ${formatNumber(main.conversions, 1)} ${objective.conversionLabel.toLowerCase()} requires ~${formatNumber(main.clicks)} clicks and an estimated ${formatCurrencyPdf(main.budget, currency)} budget (${formatCurrencyPdf(main.cpa, currency)} per result).`

    return {
      effectiveCpc,
      effectiveCtr,
      effectiveCvr,
      retentionPct: vRetention.value,
      recommendedBudget: rev.value.recommendedBudget,
      dailyBudget: rev.value.dailyBudget,
      main,
      measuredIS,
      scenarios,
      recommendations,
      summaryParagraph,
    }
  }, [
    hasError,
    vCpcOv.value,
    vCtrOv.value,
    vCvrOv.value,
    vRetention.value,
    vGoal.value,
    vAov.value,
    vMargin.value,
    vDays.value,
    vEligible.value,
    baseCpcInCurrency,
    baseCtr,
    baseCvr,
    isRevenueObjective,
    isSearch,
    country.label,
    adFormat.label,
    objective.conversionLabel,
    objective.costLabel,
    currency,
  ])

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
            ...(calc.measuredIS !== null ? [['Measured Search Impression Share', formatPercent(calc.measuredIS, 1)]] : []),
          ]
        : [
            ['Recommended Budget', formatCurrencyPdf(calc.recommendedBudget, currency)],
            ['Daily Budget Pacing', `${formatCurrencyPdf(calc.dailyBudget, currency)} / day`],
            [`Target ${objective.conversionLabel}`, formatNumber(calc.main.conversions, 1)],
            [`Estimated ${objective.costLabel}`, formatCurrencyPdf(calc.main.cpa, currency)],
            ['Effective CPC', formatCurrencyPdf(calc.effectiveCpc, currency)],
            ...(calc.measuredIS !== null ? [['Measured Search Impression Share', formatPercent(calc.measuredIS, 1)]] : []),
          ]

      await generateBrandedPdfReport({
        reportTitle: `Google Ads Estimate (${adFormat.label})`,
        platformName: 'Google Ads',
        clientName: clientName || 'Confidential Client',
        preparedBy: 'Frame Cipher Media Team',
        currency,
        country: country.label,
        industry: industry.label,
        fxRateNote: `FX assumption (${FX_ASSUMPTION_DATE}): 1 USD = ${fxRate} BDT (editable)`,
        inputsRows: [
          ['Campaign Format', adFormat.label],
          ['Objective', objective.label],
          ['Bid Strategy', bidStrategy.label],
          [isRevenueObjective ? 'Target Revenue' : `Target ${objective.conversionLabel}`, isRevenueObjective ? formatCurrencyPdf(vGoal.value, currency) : formatNumber(vGoal.value)],
          ['Effective CPC (assumption/override)', formatCurrencyPdf(calc.effectiveCpc, currency)],
          ['Effective CTR', `${calc.effectiveCtr.toFixed(2)}%`],
          ['Effective CVR', `${calc.effectiveCvr.toFixed(2)}%`],
          ['Landing Page Retention', `${calc.retentionPct}%`],
        ],
        assumptionsList: [
          ASSUMPTIONS_META.label,
          'Search Impression Share is computed only when eligible search impressions are entered by the user.',
          'Spend levels (0.7× / 1.0× / 1.5×) hold CPC and CVR constant.',
        ],
        summaryRows,
        funnelRows: [
          ['Impressions (Clicks ÷ CTR)', formatNumber(calc.main.impressions)],
          ['Clicks', formatNumber(calc.main.clicks)],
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
      <div className="flex items-center gap-2 overflow-x-auto border-b border-white/[0.08] pb-5 no-scrollbar" role="tablist" aria-label="Google Ads calculator steps">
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
              Target Geography &amp; Industry Vertical
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {ASSUMPTIONS_META.label} (updated {ASSUMPTIONS_META.updatedAt}).
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-country`} className="block text-sm font-medium text-white">Target Country</label>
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
              <label htmlFor={`${uid}-currency`} className="block text-sm font-medium text-white">Currency (auto-converts)</label>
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
              <label htmlFor={`${uid}-industry`} className="block text-sm font-medium text-white">Industry Vertical</label>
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

          <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
            <div className="text-xs font-medium text-zinc-400">
              {industry.label} — Planning assumptions (edit with your Google Ads data in Step 4)
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Starting CPC ({currency})</span>
                  <MetricHelp metricKey="CPC" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                  {formatCurrency(baseCpcInCurrency, currency)}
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
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white hover:bg-purple-700 cursor-pointer sm:w-auto"
            >
              <span>Continue to Campaign Engine</span>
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
              Select Ad Format &amp; Bidding Strategy
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Search-specific options (Match Type, Quality Score explainer, Impression Share) only appear for Search &amp; Shopping formats.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-fmt`} className="block text-sm font-medium text-white">Campaign Format</label>
              <select
                id={`${uid}-fmt`}
                value={adFormatId}
                onChange={(e) => setAdFormatId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {AD_FORMATS.map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#18181B] text-white">
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            {adFormatId === 'search' && (
              <div>
                <label htmlFor={`${uid}-match`} className="block text-sm font-medium text-white">Keyword Match Type</label>
                <select
                  id={`${uid}-match`}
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
            )}

            <div>
              <label htmlFor={`${uid}-bid`} className="block text-sm font-medium text-white">Bid Strategy</label>
              <select
                id={`${uid}-bid`}
                value={bidStrategyId}
                onChange={(e) => setBidStrategyId(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none focus:border-purple-600"
              >
                {BID_STRATEGIES.map((b) => (
                  <option key={b.id} value={b.id} className="bg-[#18181B] text-white">
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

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
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-comp`} className="block text-sm font-medium text-white">Auction Competition</label>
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
              <label htmlFor={`${uid}-season`} className="block text-sm font-medium text-white">Seasonality</label>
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
                : `For ${objective.label}, we compute required budget and cost per ${objective.conversionLabel.toLowerCase()}.`}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {isRevenueObjective ? (
              <>
                <div>
                  <label htmlFor={`${uid}-rev`} className="block text-sm font-medium text-white">Target Revenue ({currency})</label>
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
              <label htmlFor={`${uid}-days`} className="block text-sm font-medium text-white">Duration (Days)</label>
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
                Edit Assumptions &amp; QS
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

      {/* STEP 4: Honest Assumptions + Educational Second-Price Explainer */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              Planning Assumptions — Edit With Your Account Data
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Override starting assumptions with your real Google Ads CPC, CTR, CVR, and optional Keyword Planner eligible search volume.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-cpc`} className="flex items-center gap-1.5 text-sm font-medium text-white">
                <span>Custom CPC ({currency})</span>
                <MetricHelp metricKey="CPC" />
              </label>
              <input
                id={`${uid}-cpc`}
                type="number"
                step="any"
                placeholder={`Assumption: ${formatCurrency(baseCpcInCurrency, currency)}`}
                value={cpcOverride}
                onChange={(e) => setCpcOverride(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none focus:border-purple-600"
              />
              {vCpcOv.error && <p className="mt-1 text-xs text-rose-400">{vCpcOv.message}</p>}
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
              <label htmlFor={`${uid}-ret`} className="block text-sm font-medium text-white">Landing Page Retention (%)</label>
              <input
                id={`${uid}-ret`}
                type="number"
                min="10"
                max="100"
                value={retentionPct}
                onChange={(e) => setRetentionPct(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
              />
              {vRetention.error && <p className="mt-1 text-xs text-rose-400">{vRetention.message}</p>}
            </div>

            {isSearch && (
              <div>
                <label htmlFor={`${uid}-elig`} className="block text-sm font-medium text-white">
                  Eligible Search Impressions (Optional)
                </label>
                <input
                  id={`${uid}-elig`}
                  type="number"
                  min="1"
                  placeholder="From Keyword Planner (e.g. 50000)"
                  value={eligibleImpressions}
                  onChange={(e) => setEligibleImpressions(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none focus:border-purple-600"
                />
                {vEligible.error ? (
                  <p className="mt-1 text-xs text-rose-400">{vEligible.message}</p>
                ) : (
                  <p className="mt-1 text-xs text-zinc-400">Used to calculate real Search Impression Share = Impressions ÷ Eligible.</p>
                )}
              </div>
            )}

            <div>
              <label htmlFor={`${uid}-client`} className="block text-sm font-medium text-white">Client / Brand Name (PDF)</label>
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

          {/* Educational Second-Price Quality Score Explainer (Search only) */}
          {isSearch && (
            <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5 space-y-4">
              <div>
                <h4 className="font-heading text-base font-medium text-white">
                  Educational Second-Price Auction Explainer (Quality Score)
                </h4>
                <p className="mt-1 text-xs text-zinc-400">
                  Illustrative textbook formula: Actual CPC = (Competitor Ad Rank below you ÷ Your Quality Score) + $0.01. Does not artificially alter your forecast unless you type a Custom CPC above.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
                <div>
                  <label htmlFor={`${uid}-rank`} className="block text-xs font-medium text-zinc-300">Competitor Ad Rank Below You</label>
                  <input
                    id={`${uid}-rank`}
                    type="number"
                    min="0"
                    step="0.5"
                    value={competitorAdRank}
                    onChange={(e) => setCompetitorAdRank(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
                  />
                </div>
                <div>
                  <label htmlFor={`${uid}-qs`} className="block text-xs font-medium text-zinc-300">Your Quality Score (1–10)</label>
                  <input
                    id={`${uid}-qs`}
                    type="number"
                    min="1"
                    max="10"
                    step="0.5"
                    value={yourQualityScore}
                    onChange={(e) => setYourQualityScore(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums outline-none focus:border-purple-600"
                  />
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-[#121214] px-4 py-2.5">
                  <span className="block text-[11px] text-zinc-400">Illustrative Actual CPC</span>
                  <span className="font-mono text-lg font-semibold text-purple-400 tabular-nums">
                    {secondPriceDemo !== null ? `$${secondPriceDemo.toFixed(2)}` : '—'}
                  </span>
                </div>
              </div>
            </div>
          )}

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
                Google Ads Planning Estimate
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {country.label} ({currency}) · {industry.label} · {adFormat.label} ({days} days)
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
                <strong className="font-semibold text-white">Invalid input values.</strong> Go back and correct the highlighted fields.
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
                        ~{formatNumber(calc.main.clicks)} clicks
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <div className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                        <span>Effective CPC</span>
                        <MetricHelp metricKey="CPC" />
                      </div>
                      <div className="mt-2 font-heading text-2xl font-semibold text-purple-400 tabular-nums md:text-3xl">
                        {formatCurrency(calc.effectiveCpc, currency)}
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
                    CPC: {formatCurrency(calc.effectiveCpc, currency)}
                  </div>
                </div>
              </div>

              {/* Honest Search Impression Share (ONLY when Search/Shopping AND user entered eligible impressions) */}
              {isSearch && calc.measuredIS !== null && (
                <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-heading text-lg font-medium text-white">
                      Estimated Search Impression Share
                    </h4>
                    <span className="font-mono text-xl font-semibold text-emerald-400 tabular-nums">
                      {formatPercent(calc.measuredIS, 1)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Computed strictly as Planned Impressions ({formatNumber(calc.main.impressions)}) ÷ User-Entered Eligible Impressions ({formatNumber(vEligible.value)}).
                  </p>
                  <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#121214]">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${calc.measuredIS}%` }} />
                  </div>
                </div>
              )}

              {/* Spend Levels */}
              <div>
                <div className="mb-4">
                  <h4 className="font-heading text-xl font-medium text-white">Spend Levels (Same Efficiency Assumptions)</h4>
                  <p className="mt-1 text-xs text-zinc-400">
                    Illustrative 0.7×, 1.0×, and 1.5× budget tiers holding CPC and CVR constant.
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
                            href={`/contact?plan=${sc.id}&budget=${Math.round(sc.budget)}&platform=google`}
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

              <div className="rounded-2xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-xl">
                    <h4 className="font-heading text-xl font-medium text-white md:text-2xl">
                      Want Frame Cipher to Engineer Your Google Ads Campaigns?
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      We build high-intent Search architectures, negative keyword shields, Performance Max asset groups, and server-side conversion tracking.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <PosterButton href="/services/paid-advertising/google-ads" variant="primary" className="h-[48px]">
                      Explore Google Ads Service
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
