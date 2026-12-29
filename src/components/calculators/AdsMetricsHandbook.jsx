'use client'

import { useState } from 'react'
import {
  METRIC_CATEGORIES,
  ADS_METRICS,
} from '@/data/calculators/adsMetricsGlossary'
import { VisualFormulaBlock } from './MathEquationCard'
import {
  Search,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Check,
} from 'lucide-react'

/**
 * Converts a compact glossary formula string (e.g. "(Revenue / Ad Spend)" or
 * "(Clicks / Impressions) * 100") into structured fraction/token props for
 * VisualFormulaBlock so formulas are never dumped as a raw single line.
 */
function parseMetricFormula(metric) {
  const raw = String(metric.formula || '').trim()
  const primary = raw.split('=')[0].trim()

  // Pattern: (A / B) * C  or  A / B
  const suffixMatch = primary.match(/^\(([^/]+)\/([^)]+)\)\s*([×*]\s*[\d,%]+.*)$/)
  if (suffixMatch) {
    return {
      leftSide: metric.name,
      numerator: suffixMatch[1].trim(),
      denominator: suffixMatch[2].trim(),
      suffix: suffixMatch[3].replace('*', '×').trim(),
    }
  }

  const fracMatch = primary.match(/^\(?([^/]+?)\)?\s*\/\s*\(?([^)]+?)\)?$/)
  if (fracMatch) {
    return {
      leftSide: metric.name,
      numerator: fracMatch[1].trim(),
      denominator: fracMatch[2].trim(),
    }
  }

  return {
    leftSide: metric.name,
    expression: primary.replace(/\*/g, '×'),
  }
}

export default function AdsMetricsHandbook() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedMetricId, setExpandedMetricId] = useState('roas')

  const filteredMetrics = ADS_METRICS.filter((metric) => {
    const matchesCategory =
      selectedCategory === 'all' || metric.category === selectedCategory
    const matchesSearch =
      searchQuery === '' ||
      metric.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      metric.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      metric.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      metric.importance.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div
      id="metrics-encyclopedia"
      className="w-full min-w-0 max-w-full rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-8 md:p-10"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
            Digital Advertising Metrics Encyclopedia
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
            Every key ad metric explained in plain English, with stacked visual formulas, planning assumption ranges, and what to fix when numbers drop.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full md:w-72">
          <label htmlFor="metrics-handbook-search" className="sr-only">
            Search advertising metrics
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-600" />
            <input
              id="metrics-handbook-search"
              type="text"
              placeholder="Search ROAS, CPA, CTR..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[44px] w-full rounded-full border border-white/[0.12] bg-[#18181B] pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-purple-500 focus:border-purple-600"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {METRIC_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                isSelected
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/[0.2] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Metrics Accordion List */}
      <div className="mt-6 space-y-3">
        {filteredMetrics.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-8 text-center text-sm text-zinc-400">
            No metrics matched &quot;{searchQuery}&quot;. Try searching for ROAS, CPA, CTR, or CPM.
          </div>
        ) : (
          filteredMetrics.map((metric) => {
            const isExpanded = expandedMetricId === metric.id
            const parsedFormula = parseMetricFormula(metric)
            return (
              <div
                key={metric.id}
                className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                  isExpanded
                    ? 'border-purple-600/50 bg-[#18181B]'
                    : 'border-white/[0.08] bg-[#18181B]/60 hover:border-white/[0.16]'
                }`}
              >
                {/* Metric Header Bar */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedMetricId(isExpanded ? null : metric.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 p-4 text-left sm:p-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-inset"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
                    <span className="font-heading text-lg font-semibold text-white sm:text-xl">
                      {metric.name}
                    </span>
                    <span className="text-sm text-zinc-400">
                      {metric.fullName}
                    </span>
                    <span className="rounded-md border border-purple-600/30 bg-purple-600/10 px-2 py-0.5 font-mono text-[11px] font-medium text-purple-300">
                      {metric.badge}
                    </span>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-[#121214] text-zinc-300">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-purple-600" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="space-y-6 border-t border-white/[0.08] p-4 sm:p-6">
                    {/* Definition & Stacked Visual Formula Grid */}
                    <div className="grid gap-5 md:grid-cols-2">
                      <div className="space-y-3">
                        <h3 className="font-heading text-sm font-medium text-white">
                          What it means
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-300">
                          {metric.description}
                        </p>
                        <div className="rounded-lg border border-white/[0.08] bg-[#121214] p-3.5 text-xs leading-relaxed text-zinc-300">
                          <strong className="text-white">Why it matters:</strong> {metric.importance}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-heading text-sm font-medium text-white">
                          Visual Equation Breakdown
                        </h3>
                        <VisualFormulaBlock
                          leftSide={parsedFormula.leftSide}
                          numerator={parsedFormula.numerator}
                          denominator={parsedFormula.denominator}
                          suffix={parsedFormula.suffix}
                          expression={parsedFormula.expression}
                          compact
                        />
                        <p className="text-xs leading-relaxed text-zinc-400">
                          <strong className="text-zinc-200">Platform note:</strong> {metric.platformNuance}
                        </p>
                      </div>
                    </div>

                    {/* Planning Assumption Ranges Grid */}
                    <div>
                      <h3 className="mb-3 font-heading text-sm font-medium text-white">
                        Planning Assumption Ranges by Industry
                      </h3>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-lg border border-white/[0.08] bg-[#121214] p-3.5">
                          <span className="block text-xs text-zinc-400">E-Commerce</span>
                          <span className="mt-1 block font-heading text-sm font-semibold text-white tabular-nums">
                            {metric.benchmarks.ecommerce}
                          </span>
                        </div>
                        <div className="rounded-lg border border-white/[0.08] bg-[#121214] p-3.5">
                          <span className="block text-xs text-zinc-400">B2B &amp; SaaS</span>
                          <span className="mt-1 block font-heading text-sm font-semibold text-white tabular-nums">
                            {metric.benchmarks.b2b}
                          </span>
                        </div>
                        <div className="rounded-lg border border-white/[0.08] bg-[#121214] p-3.5">
                          <span className="block text-xs text-zinc-400">Lead Gen</span>
                          <span className="mt-1 block font-heading text-sm font-semibold text-white tabular-nums">
                            {metric.benchmarks.leadgen}
                          </span>
                        </div>
                        <div className="rounded-lg border border-white/[0.08] bg-[#121214] p-3.5">
                          <span className="block text-xs text-zinc-400">Local Services</span>
                          <span className="mt-1 block font-heading text-sm font-semibold text-white tabular-nums">
                            {metric.benchmarks.local}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Diagnostic Action Plan */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-purple-600" />
                        <h3 className="font-heading text-sm font-medium text-white">
                          How to improve this metric
                        </h3>
                      </div>
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {metric.troubleshooting.map((fix, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-[#121214] p-3.5 text-sm leading-relaxed text-zinc-200"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                            <span>{fix}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
