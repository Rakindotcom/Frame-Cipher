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
} from '@/data/calculators/tiktokAdsData'
import {
  FX_ASSUMPTION_DATE,
  validateMoney,
  validateMargin,
  validatePercent,
  validateDays,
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
  AlertCircle,
  RotateCcw,
  Check,
} from 'lucide-react'
import { MetricHelp } from './MetricExplainer'
import PosterButton from '@/components/home/PosterButton'

const STEPS = [
  { id: 1, label: 'Market & Industry' },
  { id: 2, label: 'Creative & Format' },
  { id: 3, label: 'Goal & Margin' },
  { id: 4, label: 'Assumptions Override' },
  { id: 5, label: 'Video Funnel Forecast' },
]

export default function TikTokAdsCalculator() {
  const uid = useId()
  const [step, setStep] = useState(1)

  // Step 1
  const [countryId, setCountryId] = useState('BD')
  const [currency, setCurrency] = useState('BDT')
  const [fxBdtPerUsd, setFxBdtPerUsd] = useState('118')
  const [industryId, setIndustryId] = useState('ecommerce')

  // Step 2
  const [objectiveId, setObjectiveId] = useState('sales')
  const [adFormatId, setAdFormatId] = useState('spark-ads')
  const [placementId, setPlacementId] = useState('tiktok-only')
  const [bidStrategyId, setBidStrategyId] = useState('lowest-cost')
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
  const [vvrOverride, setVvrOverride] = useState('')
  const [retentionPct, setRetentionPct] = useState('94')

  // Report
  const [clientName, setClientName] = useState('')
  const [downloading, setDownloading] = useState(false)

  const fxRate = Number(fxBdtPerUsd) > 0 ? Number(fxBdtPerUsd) : 118
  const isRevenueObjective = objectiveId === 'sales'
  const isVideoViewsObjective = objectiveId === 'video-views'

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
  const adFormat = AD_FORMATS.find((f) => f.id === adFormatId) ?? AD_FORMATS[0]
  const placement = PLACEMENTS.find((p) => p.id === placementId) ?? PLACEMENTS[0]
  const bidStrategy = BID_STRATEGIES.find((b) => b.id === bidStrategyId) ?? BID_STRATEGIES[0]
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
  const vVvrOv = vvrOverride.trim() === '' ? { value: null, error: null } : validatePercent(vvrOverride, { min: 1, max: 100, allowZero: false, label: '6-Second View Rate' })

  const hasError = Boolean(
    vGoal.error ||
      vAov.error ||
      vMargin.error ||
      vDays.error ||
      vRetention.error ||
      vCpmOv.error ||
      vCtrOv.error ||
      vCvrOv.error ||
      vVvrOv.error
  )

  const baseCpmUsd =
    industry.cpm *
    country.cpmMultiplier *
    adFormat.cpmMult *
    placement.cpmMult *
    bidStrategy.cpmMult *
    competition.cpmMult *
    season.cpmMult
  const baseCpmInCurrency = baseCpmUsd * getUsdRate(currency, fxRate)
  const baseCtr = industry.ctr * objective.ctrMult * adFormat.ctrMult
  const baseCvr = industry.cvr * objective.cvrMult * adFormat.cvrMult
  const baseVvr = Math.min(100, industry.vvr * objective.vvrMult)

  const calc = useMemo(() => {
    if (hasError) return null

    const effectiveCpm = vCpmOv.value ?? baseCpmInCurrency
    const effectiveCtr = vCtrOv.value ?? baseCtr
    const effectiveCvr = vCvrOv.value ?? baseCvr
    const effectiveVvr = vVvrOv.value ?? baseVvr
    const retention = vRetention.value / 100

    let recommendedBudget = 0
    let targetCount = 0

    if (isVideoViewsObjective) {
      targetCount = vGoal.value
      const requiredImpressions = targetCount / (effectiveVvr / 100)
      recommendedBudget = (requiredImpressions / 1000) * effectiveCpm
    } else {
      const rev = reverseBudget({
        revenueGoal: isRevenueObjective ? vGoal.value : undefined,
        targetResults: isRevenueObjective ? undefined : vGoal.value,
        aov: isRevenueObjective ? vAov.value : 1,
        cpm: effectiveCpm,
        ctrPct: effectiveCtr,
        cvrPct: effectiveCvr,
        retention,
      })
      if (rev.error) return null
      recommendedBudget = rev.recommendedBudget
      targetCount = rev.targetConversions
    }

    const dailyBudget = recommendedBudget / vDays.value

    const computeFunnel = (budget) => {
      const f = funnelProjection({
        budget,
        cpm: effectiveCpm,
        ctrPct: effectiveCtr,
        cvrPct: effectiveCvr,
        retention,
        aov: isRevenueObjective ? vAov.value : 0,
        marginPct: isRevenueObjective ? vMargin.value : 50,
      })
      if (f.error) return null
      const sixSecondViews = f.impressions * (effectiveVvr / 100)
      const engagements = f.impressions * (industry.engagement / 100)
      const primaryResults = isVideoViewsObjective ? sixSecondViews : f.conversions
      const costPerPrimaryResult = primaryResults > 0 ? budget / primaryResults : null
      return {
        ...f,
        sixSecondViews,
        engagements,
        primaryResults,
        costPerPrimaryResult,
      }
    }

    const main = computeFunnel(recommendedBudget)
    if (!main) return null

    const spendLevels = [
      {
        id: 'low',
        label: '0.7× Spend Level',
        mult: 0.7,
        note: 'Lower-spend test flight under the same CPM, CTR, VVR, and CVR assumptions.',
      },
      {
        id: 'recommended',
        label: '1.0× Target Spend',
        mult: 1.0,
        note: `Sized to hit your ${isRevenueObjective ? 'revenue target' : `${objective.conversionLabel.toLowerCase()} target`} under current assumptions.`,
      },
      {
        id: 'high',
        label: '1.5× Spend Level',
        mult: 1.5,
        note: 'Higher-spend projection assuming constant efficiency (actual marginal CPM may rise at scale).',
      },
    ].map((s) => {
      const b = recommendedBudget * s.mult
      const f = computeFunnel(b)
      return { ...s, budget: b, ...f }
    })

    const recommendations = []
    if (effectiveVvr < 30) {
      recommendations.push(
        `6-Second Video View Rate (${effectiveVvr.toFixed(1)}%) is below 30%. On TikTok, test stronger 3-second visual hooks and faster pacing to improve retention.`
      )
    } else {
      recommendations.push(
        `Modeled 6-second retention (${effectiveVvr.toFixed(1)}% VVR) supports ${formatNumber(main.sixSecondViews)} focused views across ${vDays.value} days.`
      )
    }

    recommendations.push(
      `Creative fatigue typically sets in faster on short-form feeds. Plan regular creative refreshes and replace these assumptions with your TikTok Ads Manager actuals once live.`
    )

    if (isRevenueObjective) {
      if (main.contributionAfterAds < 0) {
        recommendations.push(
          `At these assumptions, projected ROAS (${main.roas.toFixed(2)}×) is below break-even (${main.breakEvenRoas.toFixed(2)}×). Contribution after ads is ${formatCurrency(main.contributionAfterAds, currency)}. Lower CPM, raise CTR/CVR, or improve unit margin before scaling.`
        )
      } else {
        recommendations.push(
          `Break-even hurdle is ${main.breakEvenRoas.toFixed(2)}× ROAS (max break-even CPA ${formatCurrency(main.breakEvenCpa, currency)}). Modeled contribution after ads is ${formatCurrency(main.contributionAfterAds, currency)} before overhead.`
        )
      }
    } else {
      recommendations.push(
        `Non-revenue objective (${objective.label}): modeled ${objective.costLabel} is ${formatCurrency(main.costPerPrimaryResult, currency)} for ~${formatNumber(main.primaryResults, 1)} ${objective.conversionLabel.toLowerCase()}.`
      )
    }

    const summaryParagraph = isRevenueObjective
      ? `To target ${formatCurrency(vGoal.value, currency)} in sales for ${industry.label} in ${country.label} via TikTok (${adFormat.label}), these planning assumptions require ~${formatNumber(targetCount, 1)} ${objective.conversionLabel.toLowerCase()}. At ${formatCurrency(effectiveCpm, currency)} CPM, ${effectiveVvr.toFixed(1)}% 6s VVR, ${effectiveCtr.toFixed(2)}% CTR, ${effectiveCvr.toFixed(2)}% CVR, and ${vRetention.value}% LP retention, estimated ${vDays.value}-day ad spend is ${formatCurrency(recommendedBudget, currency)} (${formatCurrency(dailyBudget, currency)}/day), yielding ${main.roas.toFixed(2)}× ROAS and ${formatCurrency(main.contributionAfterAds, currency)} contribution after ads (before overhead).`
      : `To target ${formatNumber(targetCount, 0)} ${objective.conversionLabel.toLowerCase()} for ${industry.label} in ${country.label} via TikTok (${adFormat.label}), these planning assumptions require an estimated ${vDays.value}-day ad spend of ${formatCurrency(recommendedBudget, currency)} (${formatCurrency(dailyBudget, currency)}/day) at an estimated ${objective.costLabel} of ${formatCurrency(main.costPerPrimaryResult, currency)}.`

    return {
      effectiveCpm,
      effectiveCtr,
      effectiveCvr,
      effectiveVvr,
      effectiveCpc: main.cpc,
      targetCount,
      recommendedBudget,
      dailyBudget,
      main,
      spendLevels,
      recommendations,
      summaryParagraph,
    }
  }, [
    hasError,
    vCpmOv.value,
    vCtrOv.value,
    vCvrOv.value,
    vVvrOv.value,
    vGoal.value,
    vAov.value,
    vMargin.value,
    vDays.value,
    vRetention.value,
    baseCpmInCurrency,
    baseCtr,
    baseCvr,
    baseVvr,
    isRevenueObjective,
    isVideoViewsObjective,
    currency,
    country.label,
    industry.label,
    industry.engagement,
    adFormat.label,
    objective.label,
    objective.conversionLabel,
    objective.costLabel,
  ])

  const maxLog = calc ? Math.log10(Math.max(calc.main.impressions, 10) + 1) : 1

  const handleDownloadPdf = async () => {
    if (!calc) return
    setDownloading(true)
    try {
      const { generateBrandedPdfReport } = await import('@/lib/pdf/generateBrandedReport')
      await generateBrandedPdfReport({
        title: 'TIKTOK ADS FORECAST',
        subtitle: `${country.label} (${currency}) · ${industry.label} · ${adFormat.label} · ${objective.label}`,
        clientName: clientName.trim() || 'Confidential Client',
        summaryParagraph: calc.summaryParagraph,
        fxRateNote: `FX assumption: 1 USD = ${fxRate} BDT (dated ${FX_ASSUMPTION_DATE}, user-editable).`,
        inputsRows: [
          ['Market & Currency', `${country.label} (${currency})`],
          ['Industry & Format', `${industry.label} · ${adFormat.label}`],
          ['Objective & Placement', `${objective.label} · ${placement.label}`],
          [
            isRevenueObjective ? 'Target Revenue' : `Target ${objective.conversionLabel}`,
            isRevenueObjective
              ? formatCurrencyPdf(vGoal.value, currency)
              : formatNumber(vGoal.value, 0),
          ],
          ...(isRevenueObjective
            ? [
                ['Average Order Value (AOV)', formatCurrencyPdf(vAov.value, currency)],
                ['Gross Margin (after COGS)', `${vMargin.value}%`],
              ]
            : []),
          ['Campaign Duration', `${vDays.value} days`],
          ['LP Retention Assumption', `${vRetention.value}%`],
        ],
        assumptionsList: [
          `Effective CPM: ${formatCurrencyPdf(calc.effectiveCpm, currency)} (${cpmOverride.trim() ? 'user override' : 'planning assumption'})`,
          `Effective CTR: ${calc.effectiveCtr.toFixed(2)}% (${ctrOverride.trim() ? 'user override' : 'planning assumption'})`,
          `6-Second View Rate (VVR): ${calc.effectiveVvr.toFixed(1)}% (${vvrOverride.trim() ? 'user override' : 'planning assumption'})`,
          `Effective CVR: ${calc.effectiveCvr.toFixed(2)}% (${cvrOverride.trim() ? 'user override' : 'planning assumption'})`,
          'All default industry, format, and country multipliers are illustrative planning assumptions (source: none).',
        ],
        kpis: [
          {
            label: 'Estimated Ad Spend',
            value: formatCurrencyPdf(calc.recommendedBudget, currency),
            sub: `${formatCurrencyPdf(calc.dailyBudget, currency)} / day`,
          },
          {
            label: isRevenueObjective ? 'Projected ROAS' : `Estimated ${objective.costLabel}`,
            value: isRevenueObjective
              ? `${calc.main.roas.toFixed(2)}x`
              : formatCurrencyPdf(calc.main.costPerPrimaryResult, currency),
            sub: isRevenueObjective
              ? `Break-even: ${calc.main.breakEvenRoas.toFixed(2)}x`
              : `${formatNumber(calc.main.primaryResults, 0)} ${objective.conversionLabel}`,
          },
          {
            label: '6-Second Views',
            value: formatNumber(calc.main.sixSecondViews),
            sub: `${calc.effectiveVvr.toFixed(1)}% VVR`,
          },
          {
            label: isRevenueObjective ? 'Contribution After Ads' : 'Estimated Impressions',
            value: isRevenueObjective
              ? formatCurrencyPdf(calc.main.contributionAfterAds, currency)
              : formatNumber(calc.main.impressions),
            sub: isRevenueObjective ? 'Before overhead' : `CPM ${formatCurrencyPdf(calc.effectiveCpm, currency)}`,
          },
        ],
        funnelSteps: [
          { label: 'Video Impressions', value: formatNumber(calc.main.impressions) },
          { label: `6-Second Views (${calc.effectiveVvr.toFixed(1)}% VVR)`, value: formatNumber(calc.main.sixSecondViews) },
          { label: `Engagements (${industry.engagement}% est.)`, value: formatNumber(calc.main.engagements) },
          { label: `Link Clicks (${calc.effectiveCtr.toFixed(2)}% CTR)`, value: formatNumber(calc.main.clicks) },
          { label: `Landing Page Visits (${vRetention.value}% retention)`, value: formatNumber(calc.main.landingPageVisits) },
          { label: objective.conversionLabel, value: formatNumber(calc.main.primaryResults, 1) },
        ],
        scenarios: calc.spendLevels.map((s) => ({
          label: s.label,
          budget: formatCurrencyPdf(s.budget, currency),
          revenue: isRevenueObjective ? formatCurrencyPdf(s.revenue, currency) : `${formatNumber(s.primaryResults, 0)} ${objective.conversionLabel}`,
          roas: isRevenueObjective ? `${s.roas.toFixed(2)}x` : formatCurrencyPdf(s.costPerPrimaryResult, currency),
          cpa: formatCurrencyPdf(s.costPerPrimaryResult, currency),
          profit: isRevenueObjective ? formatCurrencyPdf(s.contributionAfterAds, currency) : '—',
        })),
        recommendations: calc.recommendations,
        fileName: `frame-cipher-tiktok-ads-${Date.now()}.pdf`,
      })
    } catch (err) {
      console.error('PDF generation error:', err)
    } finally {
      setDownloading(false)
    }
  }

  const isProfitable =
    calc && isRevenueObjective && calc.main.contributionAfterAds >= 0 && calc.main.roas >= calc.main.breakEvenRoas
  const isTight =
    calc && isProfitable && calc.main.roas < calc.main.breakEvenRoas * 1.25

  return (
    <div className="w-full min-w-0 max-w-full rounded-2xl border border-white/[0.1] bg-[#121214] p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] space-y-8">
      {/* Accessible Stepper */}
      <div
        role="tablist"
        aria-label="TikTok Ads Calculator Steps"
        className="flex items-center gap-2 overflow-x-auto border-b border-white/[0.08] pb-5 no-scrollbar"
      >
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
              className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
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

      {/* STEP 1: Market & Industry */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              TikTok Advertising Region &amp; Niche
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Select your target country and vertical to load editable planning assumptions for video CPM, 6-second view rate, and CTR.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor={`${uid}-country`} className="block text-sm font-medium text-white">
                Target Country
              </label>
              <select
                id={`${uid}-country`}
                value={countryId}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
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
                Currency
              </label>
              <select
                id={`${uid}-currency`}
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {Object.entries(CURRENCIES).map(([k, v]) => (
                  <option key={k} value={k} className="bg-[#18181B] text-white">
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-fx`} className="block text-sm font-medium text-white">
                FX Rate (BDT / 1 USD)
              </label>
              <input
                id={`${uid}-fx`}
                type="number"
                min="1"
                step="0.5"
                value={fxBdtPerUsd}
                onChange={(e) => setFxBdtPerUsd(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              />
              <span className="mt-1 block text-[11px] text-zinc-500">
                Assumption ({FX_ASSUMPTION_DATE}) — editable
              </span>
            </div>

            <div>
              <label htmlFor={`${uid}-industry`} className="block text-sm font-medium text-white">
                Industry Vertical
              </label>
              <select
                id={`${uid}-industry`}
                value={industryId}
                onChange={(e) => setIndustryId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {INDUSTRIES.map((i) => (
                  <option key={i.id} value={i.id} className="bg-[#18181B] text-white">
                    {i.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-zinc-300">
                {industry.label} — {ASSUMPTIONS_META.label}
              </div>
              <span className="text-[11px] text-zinc-500">
                Override in Step 04 with your account data
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Assumed CPM</span>
                  <MetricHelp metricKey="CPM" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                  {formatCurrency(baseCpmInCurrency, currency)}
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="text-xs text-zinc-400">Assumed 6s VVR</span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                  {formatPercent(baseVvr, 1)}
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Assumed CTR</span>
                  <MetricHelp metricKey="CTR" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                  {formatPercent(baseCtr, 2)}
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#121214] p-3.5">
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <span>Assumed CVR</span>
                  <MetricHelp metricKey="CVR" />
                </span>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-purple-400">
                  {formatPercent(baseCvr, 2)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
            >
              <span>Continue to Creative &amp; Format</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Creative & Format */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              Select Ad Format &amp; Campaign Objective
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Non-sales objectives (Leads, Traffic, Video Views, App Installs) switch the calculator to cost-per-result math without synthetic revenue.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-format`} className="block text-sm font-medium text-white">
                Ad Format
              </label>
              <select
                id={`${uid}-format`}
                value={adFormatId}
                onChange={(e) => setAdFormatId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {AD_FORMATS.map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#18181B] text-white">
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-placement`} className="block text-sm font-medium text-white">
                Placements
              </label>
              <select
                id={`${uid}-placement`}
                value={placementId}
                onChange={(e) => setPlacementId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {PLACEMENTS.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#18181B] text-white">
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-bid`} className="block text-sm font-medium text-white">
                Bid Strategy
              </label>
              <select
                id={`${uid}-bid`}
                value={bidStrategyId}
                onChange={(e) => setBidStrategyId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {BID_STRATEGIES.map((b) => (
                  <option key={b.id} value={b.id} className="bg-[#18181B] text-white">
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-objective`} className="block text-sm font-medium text-white">
                Campaign Objective
              </label>
              <select
                id={`${uid}-objective`}
                value={objectiveId}
                onChange={(e) => setObjectiveId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {OBJECTIVES.map((o) => (
                  <option key={o.id} value={o.id} className="bg-[#18181B] text-white">
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-comp`} className="block text-sm font-medium text-white">
                Market Competition
              </label>
              <select
                id={`${uid}-comp`}
                value={competitionId}
                onChange={(e) => setCompetitionId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              >
                {COMPETITION_LEVELS.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#18181B] text-white">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-season`} className="block text-sm font-medium text-white">
                Seasonality Demand
              </label>
              <select
                id={`${uid}-season`}
                value={seasonId}
                onChange={(e) => setSeasonId(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm font-medium text-white outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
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
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.28] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
            >
              <span>Continue to Goal &amp; Margin</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Goal & Margin */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              {isRevenueObjective ? 'Revenue Target & Unit Margin' : `Target ${objective.conversionLabel} & Flight`}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {isRevenueObjective
                ? 'Gross margin % after product cost (COGS). Shipping/fees/returns are separate inputs in Advanced.'
                : `Enter how many ${objective.conversionLabel.toLowerCase()} you want to generate over your campaign flight.`}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {isRevenueObjective ? (
              <>
                <div>
                  <label htmlFor={`${uid}-rev`} className="block text-sm font-medium text-white">
                    Revenue Target ({currency})
                  </label>
                  <input
                    id={`${uid}-rev`}
                    type="number"
                    min="1"
                    value={revenueGoal}
                    onChange={(e) => setRevenueGoal(e.target.value)}
                    aria-invalid={Boolean(vGoal.error)}
                    className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      vGoal.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                    }`}
                  />
                  {vGoal.error && <p className="mt-1.5 text-xs text-rose-400">{vGoal.message}</p>}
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
                    aria-invalid={Boolean(vAov.error)}
                    className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      vAov.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                    }`}
                  />
                  {vAov.error && <p className="mt-1.5 text-xs text-rose-400">{vAov.message}</p>}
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
                    aria-invalid={Boolean(vMargin.error)}
                    className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      vMargin.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                    }`}
                  />
                  {vMargin.error ? (
                    <p className="mt-1.5 text-xs text-rose-400">{vMargin.message}</p>
                  ) : (
                    <p className="mt-1 text-[11px] text-zinc-500">Range: 1–99% (after product cost)</p>
                  )}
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
                  aria-invalid={Boolean(vGoal.error)}
                  className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                    vGoal.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                  }`}
                />
                {vGoal.error && <p className="mt-1.5 text-xs text-rose-400">{vGoal.message}</p>}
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
                aria-invalid={Boolean(vDays.error)}
                className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm font-medium text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  vDays.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                }`}
              />
              {vDays.error && <p className="mt-1.5 text-xs text-rose-400">{vDays.message}</p>}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.28] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
            >
              Back
            </button>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.28] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
              >
                Edit Assumptions
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
              >
                <span>Calculate Forecast</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Overrides */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white sm:text-2xl">
              Planning Assumptions — Edit With Your Account Data
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Replace default 6-second VVR, CPM, CTR, CVR, or landing page retention with your TikTok Ads Manager actuals.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor={`${uid}-vvr`} className="block text-sm font-medium text-white">
                6-Second View Rate (VVR %)
              </label>
              <input
                id={`${uid}-vvr`}
                type="number"
                step="0.5"
                placeholder={`Assumption: ${baseVvr.toFixed(1)}%`}
                value={vvrOverride}
                onChange={(e) => setVvrOverride(e.target.value)}
                aria-invalid={Boolean(vVvrOv.error)}
                className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  vVvrOv.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                }`}
              />
              {vVvrOv.error && <p className="mt-1.5 text-xs text-rose-400">{vVvrOv.message}</p>}
            </div>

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
                aria-invalid={Boolean(vCpmOv.error)}
                className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  vCpmOv.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                }`}
              />
              {vCpmOv.error && <p className="mt-1.5 text-xs text-rose-400">{vCpmOv.message}</p>}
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
                aria-invalid={Boolean(vCtrOv.error)}
                className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  vCtrOv.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                }`}
              />
              {vCtrOv.error && <p className="mt-1.5 text-xs text-rose-400">{vCtrOv.message}</p>}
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
                aria-invalid={Boolean(vCvrOv.error)}
                className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  vCvrOv.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                }`}
              />
              {vCvrOv.error && <p className="mt-1.5 text-xs text-rose-400">{vCvrOv.message}</p>}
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
                aria-invalid={Boolean(vRetention.error)}
                className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#18181B] px-3.5 font-mono text-sm text-white tabular-nums outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  vRetention.error ? 'border-rose-500' : 'border-white/[0.12] focus:border-purple-600'
                }`}
              />
              {vRetention.error ? (
                <p className="mt-1.5 text-xs text-rose-400">{vRetention.message}</p>
              ) : (
                <p className="mt-1 text-[11px] text-zinc-500">Default 94% click-to-LP load assumption</p>
              )}
            </div>

            <div>
              <label htmlFor={`${uid}-client`} className="block text-sm font-medium text-white">
                Client / Brand Name (for PDF)
              </label>
              <input
                id={`${uid}-client`}
                type="text"
                placeholder="Optional — shown on PDF header"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.12] bg-[#18181B] px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.28] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:w-auto"
            >
              <span>View Forecast</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Results */}
      {step === 5 && (
        <div className="space-y-8" aria-live="polite">
          <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-heading text-2xl font-medium tracking-tight text-white md:text-3xl">
                TikTok Ads Performance &amp; Retention Forecast
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {country.label} · {industry.label} · {adFormat.label} · {objective.label} ({days} days)
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] bg-[#18181B] px-4 text-xs font-medium text-zinc-200 transition-colors duration-200 hover:border-white/[0.28] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Adjust Inputs</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading || !calc}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-purple-600 px-5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-purple-700 disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{downloading ? 'Building PDF…' : 'Download PDF Report'}</span>
              </button>
            </div>
          </div>

          {!calc ? (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
              <div className="flex items-center gap-2 font-semibold text-white">
                <AlertCircle className="h-5 w-5 text-rose-400" />
                <span>Forecast unavailable — please fix invalid inputs</span>
              </div>
              <p className="mt-2 text-xs text-rose-200/90">
                One or more fields contain an empty or out-of-range value. Return to Steps 03–04 to correct highlighted fields.
              </p>
            </div>
          ) : (
            <>
              {/* Profitability / Status Banner */}
              {isRevenueObjective && (
                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 ${
                    isProfitable
                      ? isTight
                        ? 'border-amber-500/30 bg-amber-500/10'
                        : 'border-emerald-500/30 bg-emerald-500/10'
                      : 'border-rose-500/30 bg-rose-500/10'
                  }`}
                >
                  {isProfitable && !isTight ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle
                      className={`mt-0.5 h-5 w-5 shrink-0 ${isTight ? 'text-amber-400' : 'text-rose-400'}`}
                    />
                  )}
                  <div className="text-xs leading-relaxed text-zinc-200">
                    <p className="font-semibold text-white">
                      {!isProfitable
                        ? 'Projected loss under current assumptions'
                        : isTight
                          ? 'Thin contribution margin — sensitive to CPM rises'
                          : 'Positive projected contribution after ads'}
                    </p>
                    <p className="mt-1">
                      Projected ROAS is <strong className="text-white">{calc.main.roas.toFixed(2)}×</strong> vs break-even{' '}
                      <strong className="text-white">{calc.main.breakEvenRoas.toFixed(2)}×</strong>. Contribution after ads (before overhead):{' '}
                      <strong className="text-white">{formatCurrency(calc.main.contributionAfterAds, currency)}</strong>.
                    </p>
                  </div>
                </div>
              )}

              {/* Primary KPI Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-purple-600/40 bg-purple-600/10 p-5">
                  <span className="text-xs font-medium text-purple-300">Estimated Ad Spend</span>
                  <p className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                    {formatCurrency(calc.recommendedBudget, currency)}
                  </p>
                  <span className="mt-1 block text-xs text-zinc-300 tabular-nums">
                    {formatCurrency(calc.dailyBudget, currency)} / day · {days} days
                  </span>
                </div>

                {isRevenueObjective ? (
                  <>
                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <span className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                        <span>Projected ROAS</span>
                        <MetricHelp metricKey="ROAS" />
                      </span>
                      <p className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                        {calc.main.roas.toFixed(2)}×
                      </p>
                      <span className="mt-1 block text-xs text-zinc-400 tabular-nums">
                        Break-even: {calc.main.breakEvenRoas.toFixed(2)}×
                      </span>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <span className="text-xs font-medium text-zinc-400">
                        Contribution after ads
                      </span>
                      <p
                        className={`mt-2 font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
                          calc.main.contributionAfterAds >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {formatCurrency(calc.main.contributionAfterAds, currency)}
                      </p>
                      <span className="mt-1 block text-xs text-zinc-400">Before overhead</span>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <span className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                        <span>Estimated CPA</span>
                        <MetricHelp metricKey="CPA" />
                      </span>
                      <p className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                        {formatCurrency(calc.main.cpa, currency)}
                      </p>
                      <span className="mt-1 block text-xs text-zinc-400 tabular-nums">
                        Break-even CPA: {formatCurrency(calc.main.breakEvenCpa, currency)}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <span className="text-xs font-medium text-zinc-400">
                        Estimated {objective.costLabel}
                      </span>
                      <p className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                        {formatCurrency(calc.main.costPerPrimaryResult, currency)}
                      </p>
                      <span className="mt-1 block text-xs text-zinc-400">Cost per result</span>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <span className="text-xs font-medium text-zinc-400">
                        Target {objective.conversionLabel}
                      </span>
                      <p className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                        {formatNumber(calc.main.primaryResults, 0)}
                      </p>
                      <span className="mt-1 block text-xs text-zinc-400">Modeled volume</span>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5">
                      <span className="text-xs font-medium text-zinc-400">6-Second Video Views</span>
                      <p className="mt-2 font-heading text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                        {formatNumber(calc.main.sixSecondViews)}
                      </p>
                      <span className="mt-1 block text-xs text-zinc-400 tabular-nums">
                        {calc.effectiveVvr.toFixed(1)}% VVR
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Plain-English Summary */}
              <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-5 text-sm leading-relaxed text-zinc-300">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" />
                <p>{calc.summaryParagraph}</p>
              </div>

              {/* Video Funnel Breakdown */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-heading text-base font-medium text-white">
                    TikTok Video Funnel Projection
                  </h4>
                  <span className="text-xs text-zinc-400 tabular-nums">
                    CPM {formatCurrency(calc.effectiveCpm, currency)} · CPC {formatCurrency(calc.effectiveCpc, currency)}
                  </span>
                </div>
                <div className="mt-5 space-y-3.5">
                  {[
                    { label: 'Video Impressions', val: calc.main.impressions, sub: `${formatCurrency(calc.effectiveCpm, currency)} CPM` },
                    { label: '6-Second Views', val: calc.main.sixSecondViews, sub: `${calc.effectiveVvr.toFixed(1)}% VVR` },
                    { label: 'Engagements (est.)', val: calc.main.engagements, sub: `${industry.engagement}% est.` },
                    { label: 'Link Clicks', val: calc.main.clicks, sub: `${calc.effectiveCtr.toFixed(2)}% CTR` },
                    { label: 'Landing Page Visits', val: calc.main.landingPageVisits, sub: `${retentionPct}% LP retention` },
                    { label: objective.conversionLabel, val: calc.main.primaryResults, sub: isVideoViewsObjective ? `${calc.effectiveVvr.toFixed(1)}% VVR` : `${calc.effectiveCvr.toFixed(2)}% CVR` },
                  ].map((row) => {
                    const pct = Math.max(6, (Math.log10(Math.max(row.val, 1) + 1) / maxLog) * 100)
                    return (
                      <div key={row.label}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-zinc-200">{row.label}</span>
                          <span className="font-mono tabular-nums text-white">
                            {formatNumber(row.val, row.val < 100 ? 1 : 0)}{' '}
                            <span className="text-zinc-500">({row.sub})</span>
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#121214]">
                          <div
                            className="h-full rounded-full bg-purple-600 transition-all duration-300"
                            style={{ width: `${Math.min(100, pct)}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Spend Levels (Honest) */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-heading text-lg font-medium text-white">
                    Spend Levels (0.7× / 1.0× / 1.5×)
                  </h4>
                  <p className="mt-1 text-xs text-zinc-400">
                    Linear spend comparison holding CPM, CTR, VVR, and CVR constant. Actual marginal efficiency can shift as budget scales.
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {calc.spendLevels.map((s) => (
                    <div
                      key={s.id}
                      className={`rounded-xl border p-5 ${
                        s.id === 'recommended'
                          ? 'border-purple-600/50 bg-purple-600/10'
                          : 'border-white/[0.08] bg-[#18181B]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-sm font-semibold text-white">{s.label}</span>
                      </div>
                      <p className="mt-2 font-mono text-2xl font-semibold text-white tabular-nums">
                        {formatCurrency(s.budget, currency)}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{s.note}</p>
                      <dl className="mt-4 space-y-2 border-t border-white/[0.08] pt-3 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">6s Views</dt>
                          <dd className="font-mono text-white tabular-nums">{formatNumber(s.sixSecondViews)}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-zinc-400">{objective.conversionLabel}</dt>
                          <dd className="font-mono text-white tabular-nums">{formatNumber(s.primaryResults, 1)}</dd>
                        </div>
                        {isRevenueObjective && (
                          <>
                            <div className="flex justify-between">
                              <dt className="text-zinc-400">Projected Revenue</dt>
                              <dd className="font-mono text-white tabular-nums">{formatCurrency(s.revenue, currency)}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-zinc-400">Contribution after ads</dt>
                              <dd
                                className={`font-mono tabular-nums ${
                                  s.contributionAfterAds >= 0 ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                              >
                                {formatCurrency(s.contributionAfterAds, currency)}
                              </dd>
                            </div>
                          </>
                        )}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Notes */}
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6">
                <h4 className="font-heading text-base font-medium text-white">
                  Planning Notes &amp; Guardrails
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                  {calc.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-white/[0.08] pt-3 text-xs text-zinc-500">
                  Estimate based on the planning assumptions above — not a guarantee. FX assumption: 1 USD = {fxRate} BDT ({FX_ASSUMPTION_DATE}).
                </p>
              </div>

              {/* Footer CTA */}
              <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#18181B] p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-heading text-base font-medium text-white">
                    Need help validating these TikTok numbers?
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Share your creative hooks and account metrics with our paid social team for a practical media plan.
                  </p>
                </div>
                <PosterButton href="/contact" className="shrink-0">
                  Book a Strategy Call
                </PosterButton>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
