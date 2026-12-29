/**
 * calculatorHubFaqs.js
 * Core calculator-field FAQs for /calculators and /tools/ads-calculator.
 * Always kept at >= 5 FAQs and rendered with validated Schema.org FAQPage JSON-LD.
 */

export const CALCULATOR_HUB_FAQS = [
  {
    question: 'What is the difference between ROAS and Break-Even ROAS in these calculators?',
    answer:
      'ROAS (Return on Ad Spend) equals Gross Revenue divided by Ad Spend. Break-Even ROAS equals 1 divided by your Gross Margin % (after product COGS). For example, at a 40% gross margin, your Break-Even ROAS is 2.50x — any campaign below 2.50x loses money on every order, while anything above 2.50x generates positive contribution after ads.',
  },
  {
    question: 'What should I enter in the Gross Margin % field?',
    answer:
      'Enter your gross margin percentage after direct product cost (COGS) — for example, if you sell an item for ৳2,000 and the product cost is ৳1,200, your gross margin is 40%. Fixed overhead like office rent, salaries, and agency retainers are intentionally kept separate, which is why the output is labeled "Contribution after ads (before overhead)."',
  },
  {
    question: 'How do CPM, CTR, and CVR work together to determine my CPA?',
    answer:
      'In impression-based auctions (Meta, TikTok), your Cost Per Click is derived as CPM ÷ (10 × CTR%). That click traffic then passes through Landing Page Retention % (default 94%) and your website Conversion Rate (CVR %) to produce orders. Improving both CTR and CVR compounds multiplicatively — lifting both by 25% reduces CPA by 36%.',
  },
  {
    question: 'Why is there a Landing Page Retention % field (default 94%)?',
    answer:
      'Not every user who clicks an ad waits for your website to finish loading. Slow mobile pages, accidental taps, or dropped connections typically cause 5% to 8% click-to-session loss. Our calculators model a 94% default retention assumption that you can edit in the Assumptions Override step using your actual Link Clicks vs Landing Page Views ratio.',
  },
  {
    question: 'How does switching between BDT and USD affect my inputs and FX rate?',
    answer:
      'Switching currency automatically converts your Revenue Target, Average Order Value (AOV), and custom CPM/CPC overrides using the displayed FX rate (default 118 BDT per 1 USD, editable at any time). BDT amounts display as whole Taka, while USD amounts under $100 display to two decimal places.',
  },
  {
    question: 'Are the default industry CPM, CPC, CTR, and CVR numbers guaranteed results?',
    answer:
      'No. All pre-filled industry numbers are editable planning assumptions meant to give you a realistic starting point. Once you have historical data from Meta Ads Manager, Google Ads, or TikTok Ads Manager, enter your own CPM, CPC, CTR, and CVR in the override fields for an account-specific forecast.',
  },
]
