/**
 * Canonical pure advertising math & validation core for Frame Cipher calculators.
 *
 * Rules:
 * - Zero fabricated metrics, zero silent Infinity/NaN/negative budgets.
 * - Invalid inputs return { value: null, error: ERROR_CODE } (or structured null result).
 * - Landing page retention is always an explicit parameter (default 1.0 = 100%).
 * - FX rates are explicitly dated, editable assumptions.
 */

export const FX_ASSUMPTION_DATE = '2026-12-29'

export const DEFAULT_FX_RATES = {
  USD: { code: 'USD', label: 'US Dollar (USD)', symbol: '$', usdRate: 1 },
  BDT: { code: 'BDT', label: 'Bangladeshi Taka (BDT)', symbol: '৳', usdRate: 118 },
  GBP: { code: 'GBP', label: 'British Pound (GBP)', symbol: '£', usdRate: 0.79 },
  EUR: { code: 'EUR', label: 'Euro (EUR)', symbol: '€', usdRate: 0.92 },
  AUD: { code: 'AUD', label: 'Australian Dollar (AUD)', symbol: 'A$', usdRate: 1.52 },
  CAD: { code: 'CAD', label: 'Canadian Dollar (CAD)', symbol: 'C$', usdRate: 1.37 },
  INR: { code: 'INR', label: 'Indian Rupee (INR)', symbol: '₹', usdRate: 86 },
  PKR: { code: 'PKR', label: 'Pakistani Rupee (PKR)', symbol: '₨', usdRate: 278 },
  AED: { code: 'AED', label: 'UAE Dirham (AED)', symbol: 'AED ', usdRate: 3.67 },
  SAR: { code: 'SAR', label: 'Saudi Riyal (SAR)', symbol: 'SAR ', usdRate: 3.75 },
  IDR: { code: 'IDR', label: 'Indonesian Rupiah (IDR)', symbol: 'Rp ', usdRate: 16300 },
  PHP: { code: 'PHP', label: 'Philippine Peso (PHP)', symbol: '₱', usdRate: 58 },
}

export const ERROR_CODES = {
  EMPTY: 'EMPTY_VALUE',
  NOT_A_NUMBER: 'NOT_A_NUMBER',
  NEGATIVE: 'NEGATIVE_VALUE',
  ZERO_OR_NEGATIVE: 'ZERO_OR_NEGATIVE',
  OUT_OF_RANGE: 'OUT_OF_RANGE',
  INVALID_MARGIN: 'INVALID_MARGIN',
  INVALID_PERCENT: 'INVALID_PERCENT',
  INVALID_RETENTION: 'INVALID_RETENTION',
  INVALID_DAYS: 'INVALID_DAYS',
  INVALID_QS: 'INVALID_QUALITY_SCORE',
  DIVIDE_BY_ZERO: 'DIVIDE_BY_ZERO',
}

function ok(value) {
  return { value, error: null }
}

function fail(error, message = '') {
  return { value: null, error, message }
}

/**
 * Parses a raw user input (string or number).
 * Empty strings are NEVER silently coerced to 0 or 1.
 */
export function parseInputNumber(raw) {
  if (raw === null || raw === undefined) return fail(ERROR_CODES.EMPTY, 'Enter a value')
  if (typeof raw === 'string') {
    const cleaned = raw.replace(/,/g, '').trim()
    if (cleaned === '') return fail(ERROR_CODES.EMPTY, 'Enter a value')
    const parsed = Number(cleaned)
    if (!Number.isFinite(parsed)) return fail(ERROR_CODES.NOT_A_NUMBER, 'Enter a valid number')
    return ok(parsed)
  }
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) return fail(ERROR_CODES.NOT_A_NUMBER, 'Enter a valid number')
    return ok(raw)
  }
  return fail(ERROR_CODES.NOT_A_NUMBER, 'Enter a valid number')
}

export function validateMoney(raw, { allowZero = true, label = 'Amount' } = {}) {
  const parsed = parseInputNumber(raw)
  if (parsed.error) return fail(parsed.error, `${label} is required`)
  if (parsed.value < 0) return fail(ERROR_CODES.NEGATIVE, `${label} cannot be negative`)
  if (!allowZero && parsed.value === 0) {
    return fail(ERROR_CODES.ZERO_OR_NEGATIVE, `${label} must be greater than 0`)
  }
  return ok(parsed.value)
}

export function validateMargin(raw) {
  const parsed = parseInputNumber(raw)
  if (parsed.error) return fail(parsed.error, 'Gross margin % is required')
  if (parsed.value <= 0 || parsed.value >= 100) {
    return fail(ERROR_CODES.INVALID_MARGIN, 'Gross margin must be between 0.1% and 99%')
  }
  return ok(parsed.value)
}

export function validatePercent(raw, { min = 0, max = 100, allowZero = false, label = 'Rate' } = {}) {
  const parsed = parseInputNumber(raw)
  if (parsed.error) return fail(parsed.error, `${label} is required`)
  if (parsed.value < min || parsed.value > max || (!allowZero && parsed.value === 0)) {
    return fail(
      ERROR_CODES.INVALID_PERCENT,
      `${label} must be between ${allowZero ? min : Math.max(min, 0.01)}% and ${max}%`
    )
  }
  return ok(parsed.value)
}

export function validateDays(raw) {
  const parsed = parseInputNumber(raw)
  if (parsed.error) return fail(parsed.error, 'Campaign days is required')
  if (parsed.value < 1 || parsed.value > 366) {
    return fail(ERROR_CODES.INVALID_DAYS, 'Days must be between 1 and 366')
  }
  return ok(parsed.value)
}

export function validateQualityScore(raw) {
  const parsed = parseInputNumber(raw)
  if (parsed.error) return fail(parsed.error, 'Quality Score is required')
  if (parsed.value < 1 || parsed.value > 10) {
    return fail(ERROR_CODES.INVALID_QS, 'Quality Score must be between 1 and 10')
  }
  return ok(parsed.value)
}

/* -------------------------------------------------------------------------- */
/* Core Pure Advertising Formulas                                             */
/* -------------------------------------------------------------------------- */

export function cpm(spend, impressions) {
  if (!Number.isFinite(spend) || spend < 0) return fail(ERROR_CODES.NEGATIVE, 'Spend must be >= 0')
  if (!Number.isFinite(impressions) || impressions <= 0) {
    return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Impressions must be > 0')
  }
  return ok((spend / impressions) * 1000)
}

export function cpcFromCpmCtr(cpmVal, ctrPct) {
  if (!Number.isFinite(cpmVal) || cpmVal < 0) return fail(ERROR_CODES.NEGATIVE, 'CPM must be >= 0')
  if (!Number.isFinite(ctrPct) || ctrPct <= 0 || ctrPct > 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'CTR must be > 0 and <= 100')
  }
  return ok(cpmVal / (10 * ctrPct))
}

export function ctr(clicks, impressions) {
  if (!Number.isFinite(clicks) || clicks < 0) return fail(ERROR_CODES.NEGATIVE, 'Clicks must be >= 0')
  if (!Number.isFinite(impressions) || impressions <= 0) {
    return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Impressions must be > 0')
  }
  return ok((clicks / impressions) * 100)
}

export function cvr(conversions, visits) {
  if (!Number.isFinite(conversions) || conversions < 0) {
    return fail(ERROR_CODES.NEGATIVE, 'Conversions must be >= 0')
  }
  if (!Number.isFinite(visits) || visits <= 0) {
    return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Visits must be > 0')
  }
  return ok((conversions / visits) * 100)
}

/**
 * CPA helper.
 * Supports:
 *   cpa({ spend, conversions }) -> spend / conversions
 *   cpa({ cpc, cvrPct, retention = 1.0 }) -> cpc / ((cvrPct / 100) * retention)
 */
export function cpa(input, secondArg, thirdArg) {
  if (typeof input === 'object' && input !== null) {
    const { spend, conversions, cpc, cvrPct, retention = 1.0 } = input
    if (spend !== undefined && conversions !== undefined) {
      if (!Number.isFinite(spend) || spend < 0) return fail(ERROR_CODES.NEGATIVE, 'Spend must be >= 0')
      if (!Number.isFinite(conversions) || conversions <= 0) {
        return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Conversions must be > 0')
      }
      return ok(spend / conversions)
    }
    if (cpc !== undefined && cvrPct !== undefined) {
      if (!Number.isFinite(cpc) || cpc < 0) return fail(ERROR_CODES.NEGATIVE, 'CPC must be >= 0')
      if (!Number.isFinite(cvrPct) || cvrPct <= 0 || cvrPct > 100) {
        return fail(ERROR_CODES.INVALID_PERCENT, 'CVR must be > 0 and <= 100')
      }
      if (!Number.isFinite(retention) || retention <= 0 || retention > 1) {
        return fail(ERROR_CODES.INVALID_RETENTION, 'Retention must be > 0 and <= 1')
      }
      return ok(cpc / ((cvrPct / 100) * retention))
    }
    return fail(ERROR_CODES.NOT_A_NUMBER, 'Provide { spend, conversions } or { cpc, cvrPct, retention }')
  }

  // Positional convenience: cpa(cpc, cvrPct, retention = 1.0)
  return cpa({ cpc: input, cvrPct: secondArg, retention: thirdArg ?? 1.0 })
}

export function roas(revenue, spend) {
  if (!Number.isFinite(revenue) || revenue < 0) return fail(ERROR_CODES.NEGATIVE, 'Revenue must be >= 0')
  if (!Number.isFinite(spend) || spend <= 0) return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Spend must be > 0')
  return ok(revenue / spend)
}

export function breakEvenRoas(marginPct) {
  if (!Number.isFinite(marginPct) || marginPct <= 0 || marginPct >= 100) {
    return fail(ERROR_CODES.INVALID_MARGIN, 'Gross margin % must be > 0 and < 100')
  }
  return ok(100 / marginPct)
}

export function breakEvenCpa(aov, cogsPct) {
  if (!Number.isFinite(aov) || aov <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'AOV must be > 0')
  if (!Number.isFinite(cogsPct) || cogsPct < 0 || cogsPct >= 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'COGS % must be >= 0 and < 100')
  }
  return ok(aov * (1 - cogsPct / 100))
}

export function targetCpa(aov, cogsPct, targetNetProfitPct = 0) {
  if (!Number.isFinite(aov) || aov <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'AOV must be > 0')
  if (!Number.isFinite(cogsPct) || cogsPct < 0 || cogsPct >= 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'COGS % must be >= 0 and < 100')
  }
  if (!Number.isFinite(targetNetProfitPct) || targetNetProfitPct < 0 || targetNetProfitPct >= 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'Target net profit % must be >= 0 and < 100')
  }
  const allowedPct = 1 - cogsPct / 100 - targetNetProfitPct / 100
  if (allowedPct < 0) return ok(0)
  return ok(aov * allowedPct)
}

export function contributionAfterAds(revenue, marginPct, spend) {
  if (!Number.isFinite(revenue) || revenue < 0) return fail(ERROR_CODES.NEGATIVE, 'Revenue must be >= 0')
  if (!Number.isFinite(spend) || spend < 0) return fail(ERROR_CODES.NEGATIVE, 'Spend must be >= 0')
  if (!Number.isFinite(marginPct) || marginPct <= 0 || marginPct >= 100) {
    return fail(ERROR_CODES.INVALID_MARGIN, 'Gross margin % must be > 0 and < 100')
  }
  return ok(revenue * (marginPct / 100) - spend)
}

export function poas(revenue, marginPct, spend) {
  if (!Number.isFinite(revenue) || revenue < 0) return fail(ERROR_CODES.NEGATIVE, 'Revenue must be >= 0')
  if (!Number.isFinite(spend) || spend <= 0) return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Spend must be > 0')
  if (!Number.isFinite(marginPct) || marginPct <= 0 || marginPct >= 100) {
    return fail(ERROR_CODES.INVALID_MARGIN, 'Gross margin % must be > 0 and < 100')
  }
  return ok((revenue * (marginPct / 100)) / spend)
}

export function acos(spend, adSales) {
  if (!Number.isFinite(spend) || spend < 0) return fail(ERROR_CODES.NEGATIVE, 'Spend must be >= 0')
  if (!Number.isFinite(adSales) || adSales <= 0) return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Ad sales must be > 0')
  return ok((spend / adSales) * 100)
}

export function tacos(spend, totalSales) {
  if (!Number.isFinite(spend) || spend < 0) return fail(ERROR_CODES.NEGATIVE, 'Spend must be >= 0')
  if (!Number.isFinite(totalSales) || totalSales <= 0) {
    return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Total sales must be > 0')
  }
  return ok((spend / totalSales) * 100)
}

export function twoStageMultiplier(ctrLiftPct, cvrLiftPct) {
  if (!Number.isFinite(ctrLiftPct) || ctrLiftPct < 0) {
    return fail(ERROR_CODES.NEGATIVE, 'CTR lift must be >= 0')
  }
  if (!Number.isFinite(cvrLiftPct) || cvrLiftPct < 0) {
    return fail(ERROR_CODES.NEGATIVE, 'CVR lift must be >= 0')
  }
  const multiplier = (1 + ctrLiftPct / 100) * (1 + cvrLiftPct / 100)
  const cpaReductionPct = (1 - 1 / multiplier) * 100
  return ok({ multiplier, cpaReductionPct })
}

/**
 * Real Search Impression Share: only computed from user-provided eligible impressions.
 */
export function impressionShare(impressions, eligibleImpressions) {
  if (!Number.isFinite(impressions) || impressions < 0) {
    return fail(ERROR_CODES.NEGATIVE, 'Impressions must be >= 0')
  }
  if (!Number.isFinite(eligibleImpressions) || eligibleImpressions <= 0) {
    return fail(ERROR_CODES.DIVIDE_BY_ZERO, 'Eligible impressions must be > 0')
  }
  return ok(Math.min(100, (impressions / eligibleImpressions) * 100))
}

/**
 * Educational second-price auction formula: Actual CPC = (Competitor Ad Rank / Your QS) + 0.01
 */
export function secondPriceActualCpc(competitorAdRank, yourQualityScore) {
  if (!Number.isFinite(competitorAdRank) || competitorAdRank < 0) {
    return fail(ERROR_CODES.NEGATIVE, 'Competitor Ad Rank must be >= 0')
  }
  if (!Number.isFinite(yourQualityScore) || yourQualityScore < 1 || yourQualityScore > 10) {
    return fail(ERROR_CODES.INVALID_QS, 'Quality Score must be between 1 and 10')
  }
  return ok(competitorAdRank / yourQualityScore + 0.01)
}

/**
 * Full-funnel forward projection.
 * Accepts either CPM + CTR (impression-based: Meta, TikTok) or CPC + CTR (click-based: Google, Generic).
 * Retention defaults to 1.0 (100% landing page load retention) unless explicitly specified.
 */
export function funnelProjection({
  budget,
  cpm: cpmVal,
  cpc: cpcVal,
  ctrPct,
  cvrPct,
  retention = 1.0,
  aov,
  marginPct,
  frequency = 1,
  isRevenueObjective = true,
}) {
  if (!Number.isFinite(budget) || budget < 0) return fail(ERROR_CODES.NEGATIVE, 'Budget must be >= 0')
  if (!Number.isFinite(ctrPct) || ctrPct <= 0 || ctrPct > 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'CTR must be between 0.01% and 100%')
  }
  if (!Number.isFinite(cvrPct) || cvrPct <= 0 || cvrPct > 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'CVR must be between 0.01% and 100%')
  }
  if (!Number.isFinite(retention) || retention <= 0 || retention > 1) {
    return fail(ERROR_CODES.INVALID_RETENTION, 'Retention must be between 0.01 and 1.0')
  }

  let impressions = 0
  let clicks = 0
  let effectiveCpc = 0
  let effectiveCpm = 0

  if (cpmVal !== undefined && cpmVal !== null) {
    if (!Number.isFinite(cpmVal) || cpmVal <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'CPM must be > 0')
    effectiveCpm = cpmVal
    impressions = (budget / cpmVal) * 1000
    clicks = impressions * (ctrPct / 100)
    effectiveCpc = cpmVal / (10 * ctrPct)
  } else if (cpcVal !== undefined && cpcVal !== null) {
    if (!Number.isFinite(cpcVal) || cpcVal <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'CPC must be > 0')
    effectiveCpc = cpcVal
    clicks = budget / cpcVal
    impressions = clicks / (ctrPct / 100)
    effectiveCpm = impressions > 0 ? (budget / impressions) * 1000 : cpcVal * 10 * ctrPct
  } else {
    return fail(ERROR_CODES.NOT_A_NUMBER, 'Provide either CPM or CPC')
  }

  const safeFreq = Number.isFinite(frequency) && frequency > 0 ? frequency : 1
  const reach = impressions / safeFreq
  const landingPageVisits = clicks * retention
  const conversions = landingPageVisits * (cvrPct / 100)
  const costPerResult = conversions > 0 ? budget / conversions : null

  if (!isRevenueObjective) {
    return ok({
      budget,
      impressions,
      reach,
      clicks,
      landingPageVisits,
      conversions,
      cpa: costPerResult,
      effectiveCpc,
      effectiveCpm,
      revenue: null,
      roas: null,
      breakEvenRoas: null,
      breakEvenCpa: null,
      contributionAfterAds: null,
      poas: null,
      acos: null,
      roi: null,
    })
  }

  if (!Number.isFinite(aov) || aov <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'AOV must be > 0')
  if (!Number.isFinite(marginPct) || marginPct <= 0 || marginPct >= 100) {
    return fail(ERROR_CODES.INVALID_MARGIN, 'Gross margin % must be between 0.1% and 99%')
  }

  const revenue = conversions * aov
  const roasVal = budget > 0 ? revenue / budget : 0
  const beRoasVal = 100 / marginPct
  const beCpaVal = aov * (marginPct / 100)
  const contribution = revenue * (marginPct / 100) - budget
  const poasVal = budget > 0 ? (revenue * (marginPct / 100)) / budget : 0
  const acosVal = revenue > 0 ? (budget / revenue) * 100 : null
  const roiVal = budget > 0 ? (contribution / budget) * 100 : 0

  return ok({
    budget,
    impressions,
    reach,
    clicks,
    landingPageVisits,
    conversions,
    cpa: costPerResult,
    effectiveCpc,
    effectiveCpm,
    revenue,
    roas: roasVal,
    breakEvenRoas: beRoasVal,
    breakEvenCpa: beCpaVal,
    contributionAfterAds: contribution,
    poas: poasVal,
    acos: acosVal,
    roi: roiVal,
  })
}

/**
 * Reverse-engineers required total & daily budget to hit a revenueGoal (sales)
 * or targetResults (leads/traffic/engagement/awareness/app).
 */
export function reverseBudget({
  revenueGoal,
  targetResults,
  aov,
  cpm: cpmVal,
  cpc: cpcVal,
  ctrPct,
  cvrPct,
  retention = 1.0,
  days = 30,
  isRevenueObjective = true,
}) {
  if (!Number.isFinite(days) || days < 1 || days > 366) {
    return fail(ERROR_CODES.INVALID_DAYS, 'Days must be between 1 and 366')
  }
  if (!Number.isFinite(ctrPct) || ctrPct <= 0 || ctrPct > 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'CTR must be between 0.01% and 100%')
  }
  if (!Number.isFinite(cvrPct) || cvrPct <= 0 || cvrPct > 100) {
    return fail(ERROR_CODES.INVALID_PERCENT, 'CVR must be between 0.01% and 100%')
  }
  if (!Number.isFinite(retention) || retention <= 0 || retention > 1) {
    return fail(ERROR_CODES.INVALID_RETENTION, 'Retention must be between 0.01 and 1.0')
  }

  let effectiveCpc = null
  if (cpmVal !== undefined && cpmVal !== null) {
    if (!Number.isFinite(cpmVal) || cpmVal <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'CPM must be > 0')
    effectiveCpc = cpmVal / (10 * ctrPct)
  } else if (cpcVal !== undefined && cpcVal !== null) {
    if (!Number.isFinite(cpcVal) || cpcVal <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'CPC must be > 0')
    effectiveCpc = cpcVal
  } else {
    return fail(ERROR_CODES.NOT_A_NUMBER, 'Provide either CPM or CPC')
  }

  let requiredConversions = 0
  if (isRevenueObjective) {
    if (!Number.isFinite(revenueGoal) || revenueGoal < 0) {
      return fail(ERROR_CODES.NEGATIVE, 'Revenue goal must be >= 0')
    }
    if (!Number.isFinite(aov) || aov <= 0) return fail(ERROR_CODES.ZERO_OR_NEGATIVE, 'AOV must be > 0')
    requiredConversions = revenueGoal / aov
  } else {
    if (!Number.isFinite(targetResults) || targetResults < 0) {
      return fail(ERROR_CODES.NEGATIVE, 'Target results must be >= 0')
    }
    requiredConversions = targetResults
  }

  const cpaRes = cpa({ cpc: effectiveCpc, cvrPct, retention })
  if (cpaRes.error) return cpaRes

  const recommendedBudget = requiredConversions * cpaRes.value
  const dailyBudget = recommendedBudget / days

  return ok({
    recommendedBudget,
    dailyBudget,
    requiredConversions,
    expectedCpa: cpaRes.value,
    effectiveCpc,
  })
}

/* -------------------------------------------------------------------------- */
/* Currency Conversion & Formatting Helpers                                   */
/* -------------------------------------------------------------------------- */

export function getUsdRate(currencyCode, customBdtRate = 118) {
  if (currencyCode === 'BDT') {
    return Number.isFinite(customBdtRate) && customBdtRate > 0 ? customBdtRate : 118
  }
  return DEFAULT_FX_RATES[currencyCode]?.usdRate ?? 1
}

export function convertCurrency(amount, fromCode, toCode, customBdtRate = 118) {
  if (!Number.isFinite(amount)) return null
  if (fromCode === toCode) return amount
  const fromRate = getUsdRate(fromCode, customBdtRate)
  const toRate = getUsdRate(toCode, customBdtRate)
  return (amount / fromRate) * toRate
}

/**
 * Formats currency values honestly:
 * - BDT: whole taka (0 decimal places)
 * - USD / others: 2 decimal places when abs(value) < 100, else 0 decimal places
 */
export function formatCurrency(value, currencyCode = 'USD', { forceDecimals } = {}) {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  const sym = DEFAULT_FX_RATES[currencyCode]?.symbol ?? '$'
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''

  let decimals = 0
  if (typeof forceDecimals === 'number') {
    decimals = forceDecimals
  } else if (currencyCode === 'BDT' || currencyCode === 'IDR') {
    decimals = 0
  } else {
    decimals = abs < 100 ? 2 : 0
  }

  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
  return `${sign}${sym}${formatted}`
}

export function formatCurrencyPdf(value, currencyCode = 'USD', opts = {}) {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  if (currencyCode === 'BDT') {
    const abs = Math.round(Math.abs(value))
    return `${value < 0 ? '-' : ''}BDT ${abs.toLocaleString('en-US')}`
  }
  return formatCurrency(value, currencyCode, opts)
}

export function formatNumber(value, decimals = 0) {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  return Number(value.toFixed(decimals)).toLocaleString('en-US', {
    maximumFractionDigits: decimals,
  })
}

export function formatPercent(value, decimals = 1) {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  return `${value.toFixed(decimals)}%`
}
