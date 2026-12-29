'use client'

import { useId, useState } from 'react'
import { TrendingUp, DollarSign, Percent, Target } from 'lucide-react'
import { MetricHelp } from './MetricExplainer'
import {
  FX_ASSUMPTION_DATE,
  breakEvenRoas,
  breakEvenCpa,
  targetCpa,
  cpcFromCpmCtr,
  twoStageMultiplier,
  validateMargin,
  validateMoney,
  validatePercent,
  convertCurrency,
  formatCurrency,
} from '@/lib/calculators/metrics'

const CURRENCY_CODES = ['BDT', 'USD']

export default function QuickCalculatorBar() {
  const uid = useId()
  const [activeTab, setActiveTab] = useState('breakeven')
  const [currency, setCurrency] = useState('BDT')
  const [fxBdtPerUsd, setFxBdtPerUsd] = useState('118')

  const fxRate = Number(fxBdtPerUsd) > 0 ? Number(fxBdtPerUsd) : 118

  // Tab 1: Break-Even ROAS + editable safety buffer assumption
  const [marginRaw, setMarginRaw] = useState('40')
  const [safetyBufferRaw, setSafetyBufferRaw] = useState('35')

  // Tab 2: Target CPA / Allowable CAC
  const [aovRaw, setAovRaw] = useState('1800')
  const [cogsRaw, setCogsRaw] = useState('50')
  const [netProfitRaw, setNetProfitRaw] = useState('15')

  // Tab 3: CPM to CPC Estimator
  const [cpmRaw, setCpmRaw] = useState('250')
  const [ctrRaw, setCtrRaw] = useState('1.8')

  // Tab 4: Funnel Multiplier (CTR x CVR)
  const [ctrLiftRaw, setCtrLiftRaw] = useState('25')
  const [cvrLiftRaw, setCvrLiftRaw] = useState('25')

  const handleCurrencyChange = (nextCurrency) => {
    if (nextCurrency === currency) return
    const conv = (raw) => {
      const n = Number(String(raw).replace(/,/g, ''))
      if (!Number.isFinite(n) || raw === '') return raw
      const converted = convertCurrency(n, currency, nextCurrency, fxRate)
      if (converted === null) return raw
      return nextCurrency === 'BDT' ? String(Math.round(converted)) : String(Number(converted.toFixed(2)))
    }
    setAovRaw(conv(aovRaw))
    setCpmRaw(conv(cpmRaw))
    setCurrency(nextCurrency)
  }

  // Validated computations via metrics.js
  const marginCheck = validateMargin(marginRaw)
  const bufferCheck = validatePercent(safetyBufferRaw, { min: 0, max: 200, allowZero: true, label: 'Safety buffer' })
  const beRoasRes = marginCheck.error ? { value: null, error: marginCheck.error } : breakEvenRoas(marginCheck.value)
  const safeRoasVal =
    beRoasRes.value !== null && !bufferCheck.error
      ? beRoasRes.value * (1 + bufferCheck.value / 100)
      : null

  const aovCheck = validateMoney(aovRaw, { allowZero: false, label: 'Average order value' })
  const cogsCheck = validatePercent(cogsRaw, { min: 0, max: 99, allowZero: true, label: 'COGS %' })
  const netProfitCheck = validatePercent(netProfitRaw, { min: 0, max: 80, allowZero: true, label: 'Desired profit %' })
  const maxCpaRes =
    !aovCheck.error && !cogsCheck.error ? breakEvenCpa(aovCheck.value, cogsCheck.value) : { value: null }
  const targetCpaRes =
    !aovCheck.error && !cogsCheck.error && !netProfitCheck.error
      ? targetCpa(aovCheck.value, cogsCheck.value, netProfitCheck.value)
      : { value: null }

  const cpmCheck = validateMoney(cpmRaw, { allowZero: false, label: 'CPM' })
  const ctrCheck = validatePercent(ctrRaw, { min: 0.01, max: 100, allowZero: false, label: 'CTR %' })
  const cpcRes = !cpmCheck.error && !ctrCheck.error ? cpcFromCpmCtr(cpmCheck.value, ctrCheck.value) : { value: null }

  const ctrLiftCheck = validatePercent(ctrLiftRaw, { min: 0, max: 200, allowZero: true, label: 'CTR lift' })
  const cvrLiftCheck = validatePercent(cvrLiftRaw, { min: 0, max: 200, allowZero: true, label: 'CVR lift' })
  const multRes =
    !ctrLiftCheck.error && !cvrLiftCheck.error
      ? twoStageMultiplier(ctrLiftCheck.value, cvrLiftCheck.value)
      : { value: null }

  const tabs = [
    { id: 'breakeven', label: 'Break-Even ROAS', icon: Percent },
    { id: 'targetcpa', label: 'Max Allowable CPA', icon: Target },
    { id: 'cpmtocpc', label: 'CPM to CPC', icon: DollarSign },
    { id: 'multiplier', label: 'Two-Stage Multiplier', icon: TrendingUp },
  ]

  return (
    <div className="w-full min-w-0 max-w-full rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl">
            Quick Ad Math Checkers
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Instant unit-economics checks before running a full campaign forecast.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full border border-white/[0.1] bg-[#18181B] p-1" role="group" aria-label="Currency selector">
            {CURRENCY_CODES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleCurrencyChange(code)}
                aria-pressed={currency === code}
                className={`min-h-[36px] rounded-full px-3.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 cursor-pointer ${
                  currency === code
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <label htmlFor={`${uid}-fx`} className="flex items-center gap-1.5 text-xs text-zinc-400">
            <span>FX (assump. {FX_ASSUMPTION_DATE}): 1 USD =</span>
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
        </div>
      </div>

      {/* Accessible Tabs */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Quick ad math calculators">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              id={`${uid}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${uid}-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                isActive
                  ? 'border border-purple-600 bg-purple-600 text-white'
                  : 'border border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/[0.2] hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Panels */}
      <div
        id={`${uid}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeTab}`}
        className="mt-6 rounded-xl border border-white/[0.08] bg-[#18181B] p-4 sm:p-6"
      >
        {activeTab === 'breakeven' && (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <div>
                <label htmlFor={`${uid}-margin`} className="flex items-center justify-between text-sm font-medium text-white">
                  <span className="flex items-center gap-1.5">
                    <span>Gross Margin % (after COGS)</span>
                    <MetricHelp metricKey="MARGIN" />
                  </span>
                  <span className="font-mono font-semibold text-purple-400 tabular-nums">
                    {marginCheck.error ? '—' : `${marginCheck.value}%`}
                  </span>
                </label>
                <input
                  id={`${uid}-margin`}
                  type="number"
                  min="1"
                  max="99"
                  value={marginRaw}
                  onChange={(e) => setMarginRaw(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3.5 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {marginCheck.error && (
                  <p className="mt-1 text-xs text-rose-400">{marginCheck.message}</p>
                )}
                <p className="mt-1.5 text-xs text-zinc-400">
                  Gross margin % after product cost (COGS). Shipping, fees, and returns are separate inputs in Advanced.
                </p>
              </div>

              <div>
                <label htmlFor={`${uid}-buffer`} className="flex items-center justify-between text-xs font-medium text-zinc-300">
                  <span>Safety-margin buffer % (Assumption — edit freely)</span>
                  <span className="font-mono text-zinc-200 tabular-nums">
                    {bufferCheck.error ? '—' : `+${bufferCheck.value}%`}
                  </span>
                </label>
                <input
                  id={`${uid}-buffer`}
                  type="number"
                  min="0"
                  max="200"
                  value={safetyBufferRaw}
                  onChange={(e) => setSafetyBufferRaw(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3.5 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {bufferCheck.error && (
                  <p className="mt-1 text-xs text-rose-400">{bufferCheck.message}</p>
                )}
              </div>
            </div>

            <div aria-live="polite" className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#121214] p-5 text-center sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-center gap-1 text-xs text-zinc-400">
                  <span>Break-Even ROAS</span>
                  <MetricHelp metricKey="BREAKEVEN_ROAS" />
                </div>
                <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-white sm:text-4xl">
                  {beRoasRes.value !== null ? `${beRoasRes.value.toFixed(2)}x` : '—'}
                </div>
                <div className="mt-1 text-xs text-rose-400">
                  {marginCheck.error ? marginCheck.message : 'Zero-contribution hurdle'}
                </div>
              </div>
              <div className="border-t border-white/[0.08] pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <div className="text-xs text-zinc-400">With +{bufferCheck.error ? '—' : bufferCheck.value}% Buffer</div>
                <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-emerald-400 sm:text-4xl">
                  {safeRoasVal !== null ? `${safeRoasVal.toFixed(2)}x` : '—'}
                </div>
                <div className="mt-1 text-xs text-emerald-400">Editable safety target</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'targetcpa' && (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="min-w-0">
                <label htmlFor={`${uid}-aov`} className="flex items-center gap-1 text-xs font-medium text-zinc-300">
                  <span>AOV ({currency})</span>
                  <MetricHelp metricKey="AOV" />
                </label>
                <input
                  id={`${uid}-aov`}
                  type="number"
                  min="1"
                  value={aovRaw}
                  onChange={(e) => setAovRaw(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {aovCheck.error && <p className="mt-1 text-[11px] text-rose-400">{aovCheck.message}</p>}
              </div>
              <div className="min-w-0">
                <label htmlFor={`${uid}-cogs`} className="block text-xs font-medium text-zinc-300">
                  COGS (%)
                </label>
                <input
                  id={`${uid}-cogs`}
                  type="number"
                  min="0"
                  max="99"
                  value={cogsRaw}
                  onChange={(e) => setCogsRaw(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {cogsCheck.error && <p className="mt-1 text-[11px] text-rose-400">{cogsCheck.message}</p>}
              </div>
              <div className="min-w-0">
                <label htmlFor={`${uid}-net`} className="block text-xs font-medium text-zinc-300">
                  Target Contribution (%)
                </label>
                <input
                  id={`${uid}-net`}
                  type="number"
                  min="0"
                  max="80"
                  value={netProfitRaw}
                  onChange={(e) => setNetProfitRaw(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {netProfitCheck.error && <p className="mt-1 text-[11px] text-rose-400">{netProfitCheck.message}</p>}
              </div>
            </div>

            <div aria-live="polite" className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#121214] p-5 text-center sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-center gap-1 text-xs text-zinc-400">
                  <span>Break-Even CPA</span>
                  <MetricHelp metricKey="CPA" />
                </div>
                <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  {formatCurrency(maxCpaRes.value, currency)}
                </div>
                <div className="mt-1 text-xs text-amber-400">Zero-contribution cap</div>
              </div>
              <div className="border-t border-white/[0.08] pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <div className="text-xs text-zinc-400">Target CPA</div>
                <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-emerald-400 sm:text-3xl">
                  {formatCurrency(targetCpaRes.value, currency)}
                </div>
                <div className="mt-1 text-xs text-emerald-400">
                  {netProfitCheck.error ? 'Enter valid %' : `Keeps ${netProfitCheck.value}% before overhead`}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cpmtocpc' && (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor={`${uid}-cpm`} className="flex items-center gap-1 text-xs font-medium text-zinc-300">
                  <span>CPM ({currency} per 1,000 views)</span>
                  <MetricHelp metricKey="CPM" />
                </label>
                <input
                  id={`${uid}-cpm`}
                  type="number"
                  step="any"
                  min="0.01"
                  value={cpmRaw}
                  onChange={(e) => setCpmRaw(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {cpmCheck.error && <p className="mt-1 text-[11px] text-rose-400">{cpmCheck.message}</p>}
              </div>
              <div className="min-w-0">
                <label htmlFor={`${uid}-ctr`} className="flex items-center gap-1 text-xs font-medium text-zinc-300">
                  <span>CTR (%)</span>
                  <MetricHelp metricKey="CTR" />
                </label>
                <input
                  id={`${uid}-ctr`}
                  type="number"
                  step="0.1"
                  min="0.01"
                  max="100"
                  value={ctrRaw}
                  onChange={(e) => setCtrRaw(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.12] bg-[#121214] px-3 font-mono text-sm text-white tabular-nums focus:border-purple-600 focus:outline-none"
                />
                {ctrCheck.error && <p className="mt-1 text-[11px] text-rose-400">{ctrCheck.message}</p>}
              </div>
            </div>

            <div aria-live="polite" className="rounded-xl border border-white/[0.08] bg-[#121214] p-5 text-center">
              <div className="flex items-center justify-center gap-1 text-xs text-zinc-400">
                <span>Resulting CPC</span>
                <MetricHelp metricKey="CPC" />
              </div>
              <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-purple-400 sm:text-4xl">
                {formatCurrency(cpcRes.value, currency)}
              </div>
              <div className="mt-1.5 text-xs text-zinc-400">
                Formula: CPC = CPM ÷ (10 × CTR%)
              </div>
            </div>
          </div>
        )}

        {activeTab === 'multiplier' && (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <div>
                <label htmlFor={`${uid}-ctrlift`} className="flex items-center justify-between text-sm font-medium text-white">
                  <span>Creative CTR Improvement (%)</span>
                  <span className="font-mono text-purple-400 tabular-nums">
                    {ctrLiftCheck.error ? '—' : `+${ctrLiftCheck.value}%`}
                  </span>
                </label>
                <input
                  id={`${uid}-ctrlift`}
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={ctrLiftCheck.error ? 0 : ctrLiftCheck.value}
                  onChange={(e) => setCtrLiftRaw(e.target.value)}
                  className="mt-2.5 w-full cursor-pointer accent-purple-600"
                />
              </div>
              <div>
                <label htmlFor={`${uid}-cvrlift`} className="flex items-center justify-between text-sm font-medium text-white">
                  <span>Landing Page CVR Improvement (%)</span>
                  <span className="font-mono text-purple-400 tabular-nums">
                    {cvrLiftCheck.error ? '—' : `+${cvrLiftCheck.value}%`}
                  </span>
                </label>
                <input
                  id={`${uid}-cvrlift`}
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={cvrLiftCheck.error ? 0 : cvrLiftCheck.value}
                  onChange={(e) => setCvrLiftRaw(e.target.value)}
                  className="mt-2.5 w-full cursor-pointer accent-purple-600"
                />
              </div>
            </div>

            <div aria-live="polite" className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#121214] p-5 text-center sm:grid-cols-2">
              <div>
                <div className="text-xs text-zinc-400">Output Multiplier</div>
                <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-emerald-400 sm:text-4xl">
                  {multRes.value ? `${multRes.value.multiplier.toFixed(2)}x` : '—'}
                </div>
                <div className="mt-1 text-xs text-emerald-400">
                  {multRes.value ? `+${((multRes.value.multiplier - 1) * 100).toFixed(1)}% conversions` : 'Enter valid lifts'}
                </div>
              </div>
              <div className="border-t border-white/[0.08] pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <div className="text-xs text-zinc-400">CPA Cost Reduction</div>
                <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-purple-400 sm:text-4xl">
                  {multRes.value ? `-${multRes.value.cpaReductionPct.toFixed(1)}%` : '—'}
                </div>
                <div className="mt-1 text-xs text-purple-400">Lower cost per order</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
