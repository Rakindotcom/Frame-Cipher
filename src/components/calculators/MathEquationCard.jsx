'use client'

import { Calculator, Layers } from 'lucide-react'

/**
 * Splits a non-fraction expression string into structured visual tokens
 * so equations are never dumped as a single flat line of text.
 */
function parseExpressionTokens(expression) {
  if (!expression || typeof expression !== 'string') return []
  return expression
    .split(/\s+(×|\*|÷|\+|−|-|→|=)\s+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

/**
 * VisualFormulaBlock
 * Reusable stacked mathematical equation renderer used across
 * MathEquationCard, AdsFormulasBreakdown, and AdsMetricsHandbook.
 * Never renders raw LaTeX or single-line equation dumps.
 */
export function VisualFormulaBlock({
  leftSide,
  numerator,
  denominator,
  suffix,
  terms,
  expression,
  compact = false,
}) {
  const hasFraction = Boolean(numerator && denominator)
  const resolvedTerms =
    Array.isArray(terms) && terms.length > 0
      ? terms
      : !hasFraction && expression
        ? parseExpressionTokens(expression).map((tok) => ({
            type: ['×', '*', '÷', '+', '−', '-', '→', '='].includes(tok) ? 'op' : 'term',
            value: tok === '*' ? '×' : tok,
          }))
        : []

  return (
    <div
      className={`w-full min-w-0 max-w-full rounded-xl border border-white/[0.08] bg-[#09090B] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        {/* Left Hand Side (Target Metric) */}
        {leftSide && (
          <div className="flex shrink-0 items-center gap-3">
            <span className="inline-flex items-center rounded-lg border border-purple-600/35 bg-purple-600/10 px-3.5 py-2 font-heading text-sm font-semibold tracking-tight text-white sm:text-base tabular-nums">
              {leftSide}
            </span>
            <span
              aria-hidden="true"
              className="font-heading text-lg font-semibold text-purple-600 sm:text-xl"
            >
              =
            </span>
          </div>
        )}

        {/* Right Hand Side: Stacked Vertical Fraction OR Structured Multi-Token Breakdown */}
        {hasFraction ? (
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
            <div className="inline-flex min-w-0 flex-col items-stretch rounded-lg border border-white/[0.08] bg-[#121214] px-4 py-3">
              {/* Numerator */}
              <div className="flex flex-col items-center border-b-2 border-purple-600 pb-2 text-center">
                <span className="text-[11px] font-medium text-zinc-400">
                  Numerator
                </span>
                <span className="mt-0.5 font-heading text-sm font-semibold text-white sm:text-base tabular-nums [overflow-wrap:anywhere]">
                  {numerator}
                </span>
              </div>
              {/* Denominator */}
              <div className="flex flex-col items-center pt-2 text-center">
                <span className="font-heading text-sm font-medium text-zinc-200 sm:text-base tabular-nums [overflow-wrap:anywhere]">
                  {denominator}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-zinc-400">
                  Denominator
                </span>
              </div>
            </div>

            {suffix && (
              <span className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#18181B] px-3.5 py-2 font-heading text-sm font-semibold text-zinc-100 sm:text-base tabular-nums">
                {suffix}
              </span>
            )}
          </div>
        ) : resolvedTerms.length > 0 ? (
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            {resolvedTerms.map((item, idx) =>
              item.type === 'op' ? (
                <span
                  key={idx}
                  className="inline-flex h-8 min-w-[30px] items-center justify-center rounded-md bg-purple-600/15 px-2 font-heading text-sm font-semibold text-purple-400"
                >
                  {item.value}
                </span>
              ) : (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 font-heading text-sm font-medium text-white sm:text-base tabular-nums [overflow-wrap:anywhere]"
                >
                  {item.value}
                </span>
              )
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}

/**
 * WorkedExampleBlock
 * Breaks every worked numerical example into:
 * 1) Given / Inputs grid
 * 2) Step-by-step calculation rows (Step label | Calculation | = Result)
 * 3) Plain-English takeaway
 */
export function WorkedExampleBlock({ workedExample, fallbackExample }) {
  if (!workedExample && !fallbackExample) return null

  const given = Array.isArray(workedExample?.given) ? workedExample.given : []
  const steps = Array.isArray(workedExample?.steps) ? workedExample.steps : []
  const takeaway = workedExample?.takeaway || ''

  return (
    <div className="w-full min-w-0 max-w-full rounded-xl border border-white/[0.08] bg-[#18181B] p-4 sm:p-5 space-y-4">
      <div className="font-heading text-sm font-medium text-white">
        Worked Numerical Breakdown
      </div>

      {/* 1. Given Inputs Grid */}
      {given.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-medium text-zinc-400">Given inputs</div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {given.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-white/[0.06] bg-[#121214] px-3.5 py-2.5"
              >
                <span className="block text-xs text-zinc-400 leading-tight">
                  {item.label}
                </span>
                <span className="mt-1 block font-heading text-sm font-semibold text-white tabular-nums">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Step-by-Step Calculation Rows */}
      {steps.length > 0 ? (
        <div className="space-y-2">
          <div className="text-xs font-medium text-zinc-400">Calculation steps</div>
          <ol className="space-y-2">
            {steps.map((st, idx) => (
              <li
                key={idx}
                className="flex flex-col gap-2 rounded-lg border border-white/[0.06] bg-[#121214] px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-purple-600 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white">{st.label}</div>
                    {st.formula && (
                      <div className="mt-0.5 text-xs font-medium text-zinc-300 tabular-nums [overflow-wrap:anywhere]">
                        {st.formula}
                      </div>
                    )}
                  </div>
                </div>
                {st.result && (
                  <span className="shrink-0 self-start rounded-md border border-purple-600/30 bg-purple-600/10 px-3 py-1 font-heading text-sm font-semibold text-white tabular-nums sm:self-center">
                    = {st.result}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      ) : fallbackExample ? (
        <p className="rounded-lg border border-white/[0.06] bg-[#121214] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-300 tabular-nums [overflow-wrap:anywhere]">
          {fallbackExample}
        </p>
      ) : null}

      {/* 3. Plain-English Takeaway */}
      {takeaway && (
        <p className="border-t border-white/[0.08] pt-3 text-sm leading-relaxed text-zinc-300">
          <strong className="font-semibold text-white">Takeaway:</strong> {takeaway}
        </p>
      )}
    </div>
  )
}

/**
 * MathEquationCard
 * Modern, Design System v3.0.0 compliant equation card with:
 * - Stacked VisualFormulaBlock (never single-line text)
 * - Optional variable breakdown legend
 * - Plain-English explanation
 * - Structured WorkedExampleBlock (Given -> Steps -> Takeaway)
 */
export default function MathEquationCard({ equation }) {
  if (!equation) return null

  return (
    <article className="flex w-full min-w-0 max-w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16]">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start gap-3 border-b border-white/[0.08] pb-4">
          <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" strokeWidth={1.75} />
          <h3 className="min-w-0 font-heading text-lg font-medium leading-snug tracking-tight text-white sm:text-xl [overflow-wrap:anywhere]">
            {equation.name}
          </h3>
        </div>

        {/* Visual Stacked Equation Canvas */}
        <VisualFormulaBlock
          leftSide={equation.leftSide}
          numerator={equation.numerator}
          denominator={equation.denominator}
          suffix={equation.suffix}
          terms={equation.terms}
          expression={equation.expression}
        />

        {/* Optional Variable Breakdown */}
        {Array.isArray(equation.variables) && equation.variables.length > 0 && (
          <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-zinc-300">
              <Layers className="h-3.5 w-3.5 text-purple-600" />
              <span>What each part means</span>
            </div>
            <dl className="grid gap-2 sm:grid-cols-2">
              {equation.variables.map((v, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-white/[0.06] bg-[#121214] px-3 py-2 text-xs"
                >
                  <dt className="font-mono font-semibold text-white">{v.symbol}</dt>
                  <dd className="mt-0.5 leading-relaxed text-zinc-400">{v.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Plain-English Explanation */}
        <p className="text-sm leading-relaxed text-zinc-300 [overflow-wrap:anywhere]">
          {equation.explanation}
        </p>
      </div>

      {/* Structured Worked Numerical Breakdown */}
      <WorkedExampleBlock
        workedExample={equation.workedExample}
        fallbackExample={equation.example}
      />
    </article>
  )
}
