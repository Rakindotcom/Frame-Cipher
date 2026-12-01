'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    q: 'What is an Amazon Ads Management Service?',
    a: 'An Amazon Ads Management Service handles the end-to-end management of Amazon advertising on behalf of a brand or seller. This typically includes campaign structure, keyword and product targeting, bids, budgets, search-term harvesting, negative targeting, reporting, and ongoing optimization across Sponsored Products, Sponsored Brands, and Display Ads.',
  },
  {
    q: 'Which Amazon Ads formats do you manage?',
    a: 'We manage Sponsored Products, Sponsored Brands, Sponsored Brands Video, Amazon Display Ads, Amazon DSP (where appropriate), and Brand Store coordination where eligible. Availability varies by account type, product category, marketplace, and advertiser eligibility.',
  },
  {
    q: 'Do I need an Amazon Brand Registry to work with you?',
    a: 'No. Sponsored Products can run without Brand Registry. However, premium formats such as Sponsored Brands headline banners, Sponsored Brands Video, and dedicated Brand Stores require Amazon Brand Registry. We tailor our campaign structure to what is currently available for your account.',
  },
  {
    q: 'What is the difference between Sponsored Products and Sponsored Brands?',
    a: 'Sponsored Products are performance-focused ads for individual products that appear in search results and on product detail pages. Sponsored Brands are brand-level ads featuring a logo, custom headline, video, or multiple curated products linking to a Brand Store or custom collection. They serve different stages of the customer journey.',
  },
  {
    q: 'What happened to Sponsored Display?',
    a: 'Amazon has consolidated its display advertising formats. The self-service product previously known as Sponsored Display is now positioned as Display Ads within Amazon\'s broader sponsored ads suite. Amazon DSP continues to provide the more advanced programmatic display and video solution.',
  },
  {
    q: 'Do you manage Amazon DSP?',
    a: 'Yes, for eligible brands. We assess whether DSP is appropriate before adding programmatic spend. Amazon DSP is considered when the audience strategy, monthly budget, product catalog depth, and business objectives justify a broader programmatic display and video approach.',
  },
  {
    q: 'What is ACOS?',
    a: 'ACOS (Advertising Cost of Sales) measures advertising spend against advertising-attributed revenue (Ad Spend ÷ Ad Revenue). It is the primary efficiency benchmark for campaign-level keyword analysis, but it does not represent the overall profit health of an Amazon business.',
  },
  {
    q: 'What is TACOS?',
    a: 'TACOS (Total Advertising Cost of Sales) measures advertising spend against total marketplace revenue, including organic sales (Ad Spend ÷ Total Revenue). TACOS helps brands evaluate how dependent overall sales are on paid advertising and whether paid velocity is lifting organic rankings.',
  },
  {
    q: 'What is a good ACOS target?',
    a: 'A useful ACOS target depends entirely on your unit economics. We calculate product COGS, Amazon referral fees, FBA fulfillment costs, returns, and contribution margins. A high-margin product can sustain a higher ACOS than a thin-margin product while generating superior dollar profits.',
  },
  {
    q: 'Do you manage Amazon listings too?',
    a: 'We audit and monitor listing readiness alongside advertising—including detail page quality, bullet clarity, imagery, Featured Offer (Buy Box) eligibility, and inventory levels. Full copy rewriting, 3D render design, or A+ Content graphic creation is handled as separate scoped creative work.',
  },
  {
    q: 'What is Amazon Attribution?',
    a: 'Amazon Attribution is Amazon\'s measurement solution that tracks how external marketing channels (such as Google Ads, Meta Ads, TikTok, email, and influencers) influence Amazon shopping activity and sales, allowing brands to earn Amazon Brand Referral Bonus fee credits.',
  },
  {
    q: 'Can you manage Amazon Ads alongside Google and Meta Ads?',
    a: 'Yes. Framecipher can coordinate messaging, creative hooks, and tracking across Google Ads, Meta Ads, and Amazon Ads using Amazon Attribution to unify the full acquisition funnel.',
  },
  {
    q: 'Can you manage Amazon Ads for multiple marketplaces?',
    a: 'Yes. We build market-specific campaign structures, budgets, localized keywords, and product strategies for Amazon US, UK, Canada, Australia, UAE, and European marketplaces rather than copying an identical setup across territories.',
  },
  {
    q: 'Can you manage Amazon Ads for Bangladesh-based businesses?',
    a: 'Yes. Framecipher is headquartered in Dhaka and manages international Amazon advertising for Bangladesh-based manufacturers, exporters, and private label brands selling through eligible overseas marketplaces.',
  },
  {
    q: 'How do you handle Prime Day and major Amazon events?',
    a: 'We prepare custom event playbooks for Prime Day, Prime Big Deal Days, Black Friday, and Cyber Monday. This includes promotional budget pacing, top-of-search placement multiplier increases, inventory buffer checks, and event-specific hourly bid monitoring.',
  },
  {
    q: 'How long does it take to launch Amazon Ads?',
    a: 'Initial account audit, break-even modeling, campaign taxonomy build, and pre-launch QA typically take between 7 to 14 days, depending on catalog size, Brand Registry status, account access, and client approvals.',
  },
  {
    q: 'Do you guarantee Amazon Ads results?',
    a: 'We do not guarantee a specific ACOS, TACOS, sales volume, organic ranking position, or revenue outcome. Amazon advertising is influenced by competitor pricing, customer demand, review ratings, inventory stock, and Amazon algorithm shifts outside any agency\'s control. We commit to disciplined account structure, aggressive search-term harvesting, and 100% transparent reporting.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : faqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
