/**
 * adsFormulas.js
 * Structured mathematical breakdowns and derivations for the Ads Budget & ROAS Engine.
 * Every equation uses structured numerator/denominator or multi-term tokens
 * (never raw LaTeX strings or cramped single-line equations).
 */

export const ADS_FORMULAS_EXPLAINED = [
  {
    id: 'funnel-mathematics',
    title: '1. The Universal Conversion Funnel Equation',
    subtitle: 'From Capital to Gross Revenue',
    overviewFormula: {
      leftSide: 'Funnel Flow',
      terms: [
        { type: 'term', value: 'Ad Spend' },
        { type: 'op', value: '→' },
        { type: 'term', value: 'Impressions' },
        { type: 'op', value: '→' },
        { type: 'term', value: 'Clicks (CTR)' },
        { type: 'op', value: '→' },
        { type: 'term', value: 'LP Visits (Retention)' },
        { type: 'op', value: '→' },
        { type: 'term', value: 'Orders (CVR)' },
        { type: 'op', value: '→' },
        { type: 'term', value: 'Revenue (AOV)' },
      ],
    },
    summary:
      'How an advertising budget flows step-by-step through impressions, click-throughs, landing page retention, conversion rate, and Average Order Value.',
    steps: [
      {
        step: 'Step 1: Impressions Generated',
        leftSide: 'Impressions',
        numerator: 'Ad Budget',
        denominator: 'CPM',
        suffix: '× 1,000',
        explanation:
          'In impression-based auctions (Meta, TikTok), your budget purchases ad views. A $1,000 budget at $10 CPM delivers exactly 100,000 ad impressions.',
      },
      {
        step: 'Step 2: Clicks Earned',
        leftSide: 'Clicks',
        expression: 'Impressions × CTR %',
        explanation:
          'If your ad achieves a 2.0% CTR, 100,000 impressions produce 2,000 link clicks (effective $0.50 CPC).',
      },
      {
        step: 'Step 3: Landing Page Visits',
        leftSide: 'LP Visits',
        expression: 'Clicks × Landing Page Retention %',
        explanation:
          'Approximately 5% to 8% of users bounce before the landing page finishes loading due to network latency or accidental taps. Default planning assumption is 94% retention (editable).',
      },
      {
        step: 'Step 4: Conversions (Purchases or Leads)',
        leftSide: 'Conversions',
        expression: 'Landing Page Visits × CVR %',
        explanation:
          'At a 2.5% on-site conversion rate, 1,880 landing page visitors generate 47 paying customers.',
      },
      {
        step: 'Step 5: Gross Revenue',
        leftSide: 'Revenue',
        expression: 'Conversions × Average Order Value (AOV)',
        explanation:
          'If Average Order Value (AOV) is $80, 47 orders generate $3,760 in gross revenue.',
      },
      {
        step: 'Step 6: Return on Ad Spend (ROAS)',
        leftSide: 'ROAS',
        numerator: 'Gross Revenue',
        denominator: 'Total Ad Budget',
        explanation:
          'On a $1,000 budget generating $3,760 in revenue, the resulting ROAS is 3.76x.',
      },
    ],
    workedExample: {
      given: [
        { label: 'Ad Spend', value: '$2,500' },
        { label: 'CPM', value: '$12.50' },
        { label: 'CTR / Retention', value: '2.0% · 94%' },
        { label: 'Website CVR', value: '3.0%' },
        { label: 'AOV', value: '$110' },
        { label: 'Gross Margin', value: '40%' },
      ],
      steps: [
        { label: 'Impressions generated', formula: '($2,500 ÷ $12.50) × 1,000', result: '200,000' },
        { label: 'Link clicks earned', formula: '200,000 × 2.0% (CPC $0.625)', result: '4,000 clicks' },
        { label: 'Landing page visits', formula: '4,000 × 94% retention', result: '3,760 visits' },
        { label: 'Completed orders', formula: '3,760 × 3.0% CVR', result: '112.8 orders' },
        { label: 'Gross revenue', formula: '112.8 × $110 AOV', result: '$12,408' },
        { label: 'Return on Ad Spend (ROAS)', formula: '$12,408 ÷ $2,500', result: '4.96x ROAS' },
        { label: 'Contribution after ads', formula: '($12,408 × 40%) − $2,500', result: '+$2,463.20' },
      ],
      takeaway: 'After product COGS and $2,500 in ads, this funnel leaves $2,463.20 in contribution before fixed overhead.',
    },
  },
  {
    id: 'break-even-economics',
    title: '2. Break-Even ROAS & Profit Margin Mechanics',
    subtitle: 'Derivation of the Zero-Profit Line',
    overviewFormula: {
      leftSide: 'Break-Even ROAS',
      numerator: '1',
      denominator: 'Gross Margin % (1 − COGS %)',
    },
    summary:
      'Why your product gross margin determines whether a 3.0x ROAS generates healthy profit or loses money on every sale.',
    steps: [
      {
        step: 'Step 1: Zero Contribution Condition',
        leftSide: 'Contribution',
        expression: 'Revenue − COGS − Ad Spend = 0',
        explanation:
          'At break-even, what remains after paying product cost (COGS) and ad spend is exactly zero. Rearranging gives Revenue × Gross Margin % = Ad Spend.',
      },
      {
        step: 'Step 2: Break-Even ROAS Hurdle',
        leftSide: 'Break-Even ROAS',
        numerator: '1',
        denominator: 'Gross Margin %',
        explanation:
          'A 20% margin requires 5.0x ROAS just to break even; 40% margin needs 2.5x ROAS; 60% margin needs 1.67x ROAS; 80% margin needs 1.25x ROAS.',
      },
      {
        step: 'Step 3: Maximum Break-Even CPA',
        leftSide: 'Max Break-Even CPA',
        expression: 'Average Order Value (AOV) × Gross Margin %',
        explanation:
          'The highest ad cost per order you can afford before losing money on the first transaction.',
      },
      {
        step: 'Step 4: Target CPA with Profit Buffer',
        leftSide: 'Target CPA',
        expression: 'AOV × (Gross Margin % − Target Profit Buffer %)',
        explanation:
          'Reserving a profit buffer (e.g. 15%) lowers your allowable CPA so every order leaves contribution for fixed overhead and growth.',
      },
    ],
    workedExample: {
      given: [
        { label: 'Client A Margin', value: '30%' },
        { label: 'Client B Margin', value: '65%' },
        { label: 'Ad Spend / Revenue', value: '$10k → $30k (3.0x)' },
      ],
      steps: [
        { label: 'Client A Break-Even ROAS', formula: '1 ÷ 0.30', result: '3.33x ROAS' },
        { label: 'Client A Contribution at 3.0x', formula: '($30,000 × 30%) − $10,000', result: '−$1,000 loss' },
        { label: 'Client B Break-Even ROAS', formula: '1 ÷ 0.65', result: '1.54x ROAS' },
        { label: 'Client B Contribution at 3.0x', formula: '($30,000 × 65%) − $10,000', result: '+$9,500' },
      ],
      takeaway: 'The exact same 3.0x ROAS loses $1,000 for Client A but generates $9,500 in contribution for Client B.',
    },
  },
  {
    id: 'two-stage-multiplier',
    title: '3. The Two-Stage Multiplier: CTR × CVR',
    subtitle: 'The Compounding Power of Creative & Landing Page Synergy',
    overviewFormula: {
      leftSide: 'CPA',
      numerator: 'CPM',
      denominator: '1,000 × CTR × Retention × CVR',
    },
    summary:
      'Why lifting both ad creative CTR and landing page CVR slashes customer acquisition cost multiplicatively rather than additively.',
    steps: [
      {
        step: 'Step 1: Combined Efficiency Multiplier',
        leftSide: 'Throughput Multiplier',
        expression: '(1 + CTR Lift) × (1 + CVR Lift)',
        explanation:
          'Lifting CTR by +25% (e.g. 1.6% → 2.0%) AND lifting CVR by +25% (e.g. 2.0% → 2.5%) multiplies total conversions by 1.25 × 1.25 = 1.5625 (+56.25% more orders from the same spend).',
      },
      {
        step: 'Step 2: Resulting CPA Reduction',
        leftSide: 'New CPA',
        numerator: 'Old CPA',
        denominator: 'Throughput Multiplier (1.5625)',
        explanation:
          'Dividing Old CPA by 1.5625 leaves 0.64 × Old CPA — a 36.0% reduction in CPA without changing your budget or auction CPM.',
      },
    ],
    workedExample: {
      given: [
        { label: 'Budget / CPM', value: '$5,000 · $10 CPM' },
        { label: 'Baseline CTR / CVR', value: '1.5% · 2.0%' },
        { label: 'Optimized CTR / CVR', value: '2.2% · 3.0%' },
      ],
      steps: [
        { label: 'Baseline orders ($100 AOV)', formula: '500k imp → 7,500 clicks → 7,050 visits × 2.0%', result: '141 orders ($35.46 CPA)' },
        { label: 'Optimized orders ($100 AOV)', formula: '500k imp → 11,000 clicks → 10,340 visits × 3.0%', result: '310 orders ($16.12 CPA)' },
        { label: 'ROAS lift on same $5,000 spend', formula: '2.82x baseline → 6.20x optimized', result: '−54.5% CPA' },
      ],
      takeaway: 'Improving both creative CTR and landing page CVR more than doubles orders on the exact same ad budget.',
    },
  },
  {
    id: 'google-quality-score',
    title: '4. Google Quality Score & Second-Price Auction Economics',
    subtitle: 'How Second-Price Search Auctions Work',
    overviewFormula: {
      leftSide: 'Actual CPC',
      numerator: 'Ad Rank of Competitor Below You',
      denominator: 'Your Quality Score',
      suffix: '+ $0.01',
    },
    summary:
      'How Google’s second-price auction rewards relevant ads and fast landing pages with lower click costs for the exact same ad position.',
    steps: [
      {
        step: 'Step 1: Quality Score Components (1 to 10)',
        leftSide: 'Quality Score',
        expression: 'Expected CTR + Ad Relevance + Landing Page Experience',
        explanation:
          'Quality Score summarizes three diagnostic signals relative to competing advertisers on the same keyword.',
      },
      {
        step: 'Step 2: Second-Price Actual CPC',
        leftSide: 'Actual CPC',
        numerator: 'Next Competitor Ad Rank',
        denominator: 'Your Quality Score',
        suffix: '+ $0.01',
        explanation:
          'Because your Quality Score sits in the denominator, higher relevance lets you beat higher-bidding competitors while paying a lower actual CPC.',
      },
    ],
    workedExample: {
      given: [
        { label: 'Competitor Ad Rank', value: '16' },
        { label: 'Advertiser A QS', value: '10 / 10' },
        { label: 'Advertiser B QS', value: '4 / 10' },
      ],
      steps: [
        { label: 'Advertiser A Actual CPC', formula: '(16 ÷ 10) + $0.01', result: '$1.61 CPC' },
        { label: 'Advertiser B Actual CPC', formula: '(16 ÷ 4) + $0.01', result: '$4.01 CPC' },
      ],
      takeaway: 'Real auctions vary by query, device, and ad assets; verify with your Google Ads Quality Score columns.',
    },
  },
  {
    id: 'search-impression-share',
    title: '5. Search Impression Share & Lost IS Dynamics',
    subtitle: 'Budget Constraint vs. Rank Constraint Diagnosis',
    overviewFormula: {
      leftSide: 'Impression Share',
      numerator: 'Impressions Received',
      denominator: 'Total Eligible Search Impressions',
      suffix: '× 100%',
    },
    summary:
      'Diagnosing whether missed search volume comes from daily budget caps (Lost IS Budget) or insufficient Ad Rank (Lost IS Rank).',
    steps: [
      {
        step: 'Step 1: Measured Impression Share',
        leftSide: 'Impression Share',
        numerator: 'Impressions Received',
        denominator: 'Total Eligible Impressions',
        suffix: '× 100%',
        explanation:
          'Impression Share can only be calculated when you know total eligible search volume from Google Ads or Keyword Planner.',
      },
      {
        step: 'Step 2: Auction Coverage Balance',
        leftSide: '100% Eligible Volume',
        expression: 'Impression Share + Lost IS (Rank) + Lost IS (Budget)',
        explanation:
          'Lost IS (Budget) means your daily cap ran out early; Lost IS (Rank) means bids or Quality Score were too low to enter the auction.',
      },
    ],
    workedExample: {
      given: [
        { label: 'Impression Share', value: '48%' },
        { label: 'Lost IS (Rank)', value: '38%' },
        { label: 'Lost IS (Budget)', value: '14%' },
      ],
      steps: [
        { label: 'Verify total coverage', formula: '48% + 38% + 14%', result: '100% eligible' },
        { label: 'Identify primary bottleneck', formula: '38% Lost (Rank) vs 14% Lost (Budget)', result: 'Ad Rank bottleneck' },
      ],
      takeaway: 'Improve ad relevance, keyword-to-landing-page alignment, and Quality Score first before raising daily spend.',
    },
  },
]
