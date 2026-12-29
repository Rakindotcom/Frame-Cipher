import test from 'node:test'
import assert from 'node:assert/strict'

import { ALL_ADS_CALCULATORS } from '../src/data/calculators/allAdsCalculatorsConfig.js'
import { CALCULATOR_HUB_FAQS } from '../src/data/calculators/calculatorHubFaqs.js'
import { ADS_FORMULAS_EXPLAINED } from '../src/data/calculators/adsFormulas.js'
import { buildCalculatorFaqJsonLd, validateFaqJsonLd } from '../src/lib/calculators/faqSchema.js'

test('CALCULATOR_HUB_FAQS has at least 5 FAQs and produces valid FAQPage JSON-LD', () => {
  assert.ok(
    CALCULATOR_HUB_FAQS.length >= 5,
    `Expected >= 5 hub FAQs, got ${CALCULATOR_HUB_FAQS.length}`
  )
  const schema = buildCalculatorFaqJsonLd(CALCULATOR_HUB_FAQS)
  const validation = validateFaqJsonLd(schema, 5)
  assert.equal(validation.valid, true, validation.errors.join('; '))
  assert.equal(JSON.parse(JSON.stringify(schema))['@type'], 'FAQPage')
})

test('every dedicated calculator in ALL_ADS_CALCULATORS has >= 5 FAQs and valid FAQPage JSON-LD', () => {
  assert.equal(ALL_ADS_CALCULATORS.length, 10)
  for (const calc of ALL_ADS_CALCULATORS) {
    assert.ok(
      Array.isArray(calc.faqs) && calc.faqs.length >= 5,
      `${calc.slug} has ${calc.faqs?.length ?? 0} FAQs (minimum 5 required)`
    )
    const schema = buildCalculatorFaqJsonLd(calc.faqs)
    const validation = validateFaqJsonLd(schema, 5)
    assert.equal(
      validation.valid,
      true,
      `${calc.slug} FAQPage JSON-LD invalid: ${validation.errors.join('; ')}`
    )
  }
})

test('validateFaqJsonLd catches invalid or under-populated FAQ schemas', () => {
  const tooFew = buildCalculatorFaqJsonLd([
    { question: 'Q1?', answer: 'A1.' },
    { question: 'Q2?', answer: 'A2.' },
  ])
  const res = validateFaqJsonLd(tooFew, 5)
  assert.equal(res.valid, false)
  assert.ok(res.errors.some((e) => e.includes('at least 5')))
})

test('ADS_FORMULAS_EXPLAINED contains structured visual equations and zero raw LaTeX backslashes', () => {
  assert.ok(ADS_FORMULAS_EXPLAINED.length >= 5)
  const serialized = JSON.stringify(ADS_FORMULAS_EXPLAINED)
  assert.equal(serialized.includes('\\text{'), false, 'Raw LaTeX \\text{} found in adsFormulas.js')
  assert.equal(serialized.includes('\\frac{'), false, 'Raw LaTeX \\frac{} found in adsFormulas.js')

  for (const formula of ADS_FORMULAS_EXPLAINED) {
    assert.ok(formula.overviewFormula, `${formula.id} missing overviewFormula`)
    assert.ok(Array.isArray(formula.steps) && formula.steps.length >= 2)
    for (const step of formula.steps) {
      const hasVisual =
        Boolean(step.numerator && step.denominator) ||
        Boolean(step.expression) ||
        (Array.isArray(step.terms) && step.terms.length > 0)
      assert.equal(hasVisual, true, `${formula.id} step "${step.step}" missing visual math structure`)
    }
  }
})
