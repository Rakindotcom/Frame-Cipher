import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ERROR_CODES,
  cpm,
  cpcFromCpmCtr,
  ctr,
  cvr,
  cpa,
  roas,
  breakEvenRoas,
  breakEvenCpa,
  targetCpa,
  contributionAfterAds,
  poas,
  acos,
  tacos,
  twoStageMultiplier,
  impressionShare,
  secondPriceActualCpc,
  funnelProjection,
  reverseBudget,
  convertCurrency,
  formatCurrency,
  parseInputNumber,
} from '../src/lib/calculators/metrics.js'

function assertClose(actual, expected, tolerance = 0.01) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`
  )
}

test('breakEvenRoas returns exact hurdle and rejects invalid margins', () => {
  assertClose(breakEvenRoas(40).value, 2.5, 0.001)
  assertClose(breakEvenRoas(35).value, 2.857, 0.001)

  assert.equal(breakEvenRoas(0).value, null)
  assert.equal(breakEvenRoas(0).error, ERROR_CODES.INVALID_MARGIN)
  assert.equal(breakEvenRoas(100).value, null)
  assert.equal(breakEvenRoas(100).error, ERROR_CODES.INVALID_MARGIN)
  assert.equal(breakEvenRoas(-10).value, null)
})

test('breakEvenCpa and targetCpa match exact unit economics', () => {
  assertClose(breakEvenCpa(85, 50).value, 42.5, 0.001)
  assertClose(targetCpa(85, 50, 15).value, 29.75, 0.001)

  assert.equal(breakEvenCpa(0, 50).value, null)
  assert.equal(breakEvenCpa(0, 50).error, ERROR_CODES.ZERO_OR_NEGATIVE)
  assert.equal(targetCpa(-10, 50, 15).value, null)
})

test('cpcFromCpmCtr computes 0.667 for CPM 12 and CTR 1.8%', () => {
  assertClose(cpcFromCpmCtr(12, 1.8).value, 0.667, 0.001)
  assert.equal(cpcFromCpmCtr(12, 0).value, null)
  assert.equal(cpcFromCpmCtr(12, 105).value, null)
  assert.equal(cpcFromCpmCtr(-5, 2).value, null)
})

test('twoStageMultiplier computes 1.5625x and 36.0% CPA reduction for +25% / +25%', () => {
  const res = twoStageMultiplier(25, 25)
  assert.equal(res.error, null)
  assertClose(res.value.multiplier, 1.5625, 0.0001)
  assertClose(res.value.cpaReductionPct, 36.0, 0.01)
})

test('funnelProjection with 100% retention matches exact textbook numbers', () => {
  const res = funnelProjection({
    budget: 10000,
    cpm: 100,
    ctrPct: 2,
    cvrPct: 5,
    retention: 1.0,
    aov: 500,
    marginPct: 40,
  })
  assert.equal(res.error, null)
  assertClose(res.value.impressions, 100000, 0.01)
  assertClose(res.value.clicks, 2000, 0.01)
  assertClose(res.value.conversions, 100, 0.01)
  assertClose(res.value.revenue, 50000, 0.01)
  assertClose(res.value.cpa, 100, 0.01)
  assertClose(res.value.roas, 5.0, 0.001)
})

test('funnelProjection with 94% retention yields 94 conversions and CPA 106.38', () => {
  const res = funnelProjection({
    budget: 10000,
    cpm: 100,
    ctrPct: 2,
    cvrPct: 5,
    retention: 0.94,
    aov: 500,
    marginPct: 40,
  })
  assert.equal(res.error, null)
  assertClose(res.value.conversions, 94, 0.01)
  assertClose(res.value.cpa, 106.38, 0.01)
})

test('acos and tacos compute exact percentages', () => {
  assertClose(acos(20000, 50000).value, 40, 0.001)
  assertClose(tacos(20000, 200000).value, 10, 0.001)
  assert.equal(acos(20000, 0).value, null)
  assert.equal(tacos(20000, 0).value, null)
})

test('cpm, ctr, cvr, cpa, roas, contributionAfterAds, poas, impressionShare, secondPriceActualCpc', () => {
  assertClose(cpm(500, 50000).value, 10, 0.001)
  assertClose(ctr(200, 10000).value, 2, 0.001)
  assertClose(cvr(25, 1000).value, 2.5, 0.001)
  assertClose(cpa({ spend: 1000, conversions: 20 }).value, 50, 0.001)
  assertClose(cpa({ cpc: 2, cvrPct: 4, retention: 1.0 }).value, 50, 0.001)
  assertClose(roas(50000, 10000).value, 5, 0.001)
  assertClose(contributionAfterAds(50000, 40, 10000).value, 10000, 0.01)
  assertClose(poas(50000, 40, 10000).value, 2.0, 0.001)
  assertClose(impressionShare(4000, 10000).value, 40, 0.01)
  assertClose(secondPriceActualCpc(16, 10).value, 1.61, 0.001)
})

test('reverseBudget works for both revenue and non-revenue objectives', () => {
  const sales = reverseBudget({
    revenueGoal: 50000,
    aov: 500,
    cpm: 100,
    ctrPct: 2,
    cvrPct: 5,
    retention: 1.0,
    days: 30,
    isRevenueObjective: true,
  })
  assert.equal(sales.error, null)
  assertClose(sales.value.recommendedBudget, 10000, 0.01)
  assertClose(sales.value.requiredConversions, 100, 0.01)

  const leads = reverseBudget({
    targetResults: 100,
    cpc: 2,
    ctrPct: 2,
    cvrPct: 10,
    retention: 1.0,
    days: 20,
    isRevenueObjective: false,
  })
  assert.equal(leads.error, null)
  assertClose(leads.value.recommendedBudget, 2000, 0.01)
  assertClose(leads.value.dailyBudget, 100, 0.01)
})

test('invalid inputs return null + error code, never Infinity/NaN/negative budget', () => {
  assert.equal(parseInputNumber('').error, ERROR_CODES.EMPTY)
  assert.equal(parseInputNumber('   ').error, ERROR_CODES.EMPTY)

  const negBudget = funnelProjection({
    budget: -500,
    cpm: 10,
    ctrPct: 2,
    cvrPct: 3,
    aov: 100,
    marginPct: 40,
  })
  assert.equal(negBudget.value, null)
  assert.equal(negBudget.error, ERROR_CODES.NEGATIVE)

  const zeroAov = funnelProjection({
    budget: 1000,
    cpm: 10,
    ctrPct: 2,
    cvrPct: 3,
    aov: 0,
    marginPct: 40,
  })
  assert.equal(zeroAov.value, null)
  assert.equal(zeroAov.error, ERROR_CODES.ZERO_OR_NEGATIVE)

  const badCtr = funnelProjection({
    budget: 1000,
    cpm: 10,
    ctrPct: 120,
    cvrPct: 3,
    aov: 100,
    marginPct: 40,
  })
  assert.equal(badCtr.value, null)
  assert.equal(badCtr.error, ERROR_CODES.INVALID_PERCENT)
})

test('currency conversion and honest formatting (whole taka BDT, 2dp USD under 100)', () => {
  assertClose(convertCurrency(100, 'USD', 'BDT', 118), 11800, 0.01)
  assertClose(convertCurrency(11800, 'BDT', 'USD', 118), 100, 0.01)
  assert.equal(formatCurrency(1234.56, 'BDT'), '৳1,235')
  assert.equal(formatCurrency(42.5, 'USD'), '$42.50')
  assert.equal(formatCurrency(1250, 'USD'), '$1,250')
  assert.equal(formatCurrency(null, 'USD'), '—')
})
