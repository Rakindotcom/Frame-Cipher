'use client'

import { useState } from 'react'
import { ADS_FORMULAS_EXPLAINED } from '@/data/calculators/adsFormulas'
import { VisualFormulaBlock, WorkedExampleBlock } from './MathEquationCard'

export default function AdsFormulasBreakdown() {
  const [selectedFormulaId, setSelectedFormulaId] = useState(ADS_FORMULAS_EXPLAINED[0].id)
  const activeFormula =
    ADS_FORMULAS_EXPLAINED.find((f) => f.id === selectedFormulaId) ??
    ADS_FORMULAS_EXPLAINED[0]

  return (
    <div
      id="mathematical-derivations"
      className="w-full min-w-0 max-w-full rounded-2xl border border-white/[0.08] bg-[#121214] p-5 sm:p-8 md:p-10"
    >
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-6">
        <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-tight text-white sm:text-4xl md:text-5xl">
          How the Performance Math Works
        </h2>
        <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
          Every equation behind our calculators broken down visually into stacked fractions, individual variables, and numbered numerical steps.
        </p>
      </div>

      {/* Formula Selector Tabs */}
      <div
        role="tablist"
        aria-label="Advertising math derivations"
        className="mt-6 flex flex-wrap gap-2"
      >
        {ADS_FORMULAS_EXPLAINED.map((formula, idx) => {
          const isSelected = selectedFormulaId === formula.id
          return (
            <button
              key={formula.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedFormulaId(formula.id)}
              className={`min-h-[44px] rounded-full border px-4 py-2 text-left text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                isSelected
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/[0.2] hover:text-white'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}. {formula.title.split('. ')[1] || formula.title}
            </button>
          )
        })}
      </div>

      {/* Active Formula Display Panel */}
      <div className="mt-6 space-y-6 rounded-2xl border border-white/[0.08] bg-[#18181B] p-5 sm:p-6 md:p-8">
        <div className="space-y-4">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white md:text-2xl">
              {activeFormula.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {activeFormula.summary}
            </p>
          </div>

          {activeFormula.overviewFormula && (
            <VisualFormulaBlock
              leftSide={activeFormula.overviewFormula.leftSide}
              numerator={activeFormula.overviewFormula.numerator}
              denominator={activeFormula.overviewFormula.denominator}
              suffix={activeFormula.overviewFormula.suffix}
              terms={activeFormula.overviewFormula.terms}
              expression={activeFormula.overviewFormula.expression}
            />
          )}
        </div>

        {/* Step-by-Step Breakdown */}
        <div className="space-y-4">
          <h4 className="font-heading text-base font-medium text-white">
            Step-by-Step Equation Breakdown
          </h4>

          <div className="grid gap-4 lg:grid-cols-2">
            {activeFormula.steps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#121214] p-4 sm:p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                    <span className="font-mono text-purple-600 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-heading text-sm font-medium text-white">
                      {step.step}
                    </span>
                  </div>

                  <VisualFormulaBlock
                    leftSide={step.leftSide}
                    numerator={step.numerator}
                    denominator={step.denominator}
                    suffix={step.suffix}
                    terms={step.terms}
                    expression={step.expression}
                    compact
                  />
                </div>

                <p className="text-sm leading-relaxed text-zinc-300">
                  {step.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Real-World Worked Numerical Example */}
        <div className="rounded-xl border border-white/[0.08] bg-[#121214] p-1">
          <WorkedExampleBlock workedExample={activeFormula.workedExample} />
        </div>
      </div>
    </div>
  )
}
