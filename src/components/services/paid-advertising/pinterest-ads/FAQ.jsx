'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    q: 'What is Pinterest Ads Management Service?',
    a: 'Pinterest Ads Management Service covers campaign strategy, account setup, targeting, Pin creative, catalog advertising, conversion tracking, optimization, and performance reporting. The final scope depends on the campaign objective and business requirements.',
  },
  {
    q: 'How do Pinterest Ads work?',
    a: 'Pinterest Ads help businesses reach people as they discover products, ideas, and content on Pinterest. Campaign performance depends on the selected objective, targeting, creative, budget, bidding strategy, and conversion setup. Pinterest currently supports objectives including Brand Awareness, Video Completion, Consideration, Leads, and Sales.',
  },
  {
    q: "What are Pinterest's current campaign objectives?",
    a: "Pinterest's current Ads Manager includes Consideration, Leads, and Sales, along with Brand Awareness and Video Completion objectives. Pinterest has also replaced the older Conversions and Catalog Sales objectives with Leads and Sales in its updated campaign structure. Existing legacy campaigns remain editable during the transition period.",
  },
  {
    q: 'What is Pinterest Performance+?',
    a: 'Pinterest Performance+ combines automation and AI features across campaign setup, targeting, bidding, and eligible creative optimization. It is currently available for Consideration, Leads, and Sales campaigns.',
  },
  {
    q: 'What is an Actalike audience?',
    a: 'An Actalike audience helps advertisers reach people who behave similarly to an existing audience. Depending on the setup, source audiences can include customer lists, site visitors, engagement audiences, or other supported audience types.',
  },
  {
    q: 'Do you provide Pinterest Tag and Conversions API setup?',
    a: 'Yes. We can implement Pinterest Tag, Conversions API, conversion events, testing, and deduplication where the campaign\'s technical setup supports them. Pinterest currently supports both Tag and Conversions API for conversion measurement.',
  },
  {
    q: 'Do I need a product catalog to run Pinterest Ads?',
    a: 'No. A catalog is necessary for catalog-based Shopping Ads, but other campaigns can use standard Pin creative. Pinterest currently allows Product Catalog as a creative source for applicable Consideration and Sales campaigns.',
  },
  {
    q: 'Can you manage Pinterest Shopping Ads?',
    a: 'Yes. For eligible ecommerce accounts, we can manage catalog setup, Product Groups, Shopping Ads, dynamic retargeting, creative, tracking, and optimization.',
  },
  {
    q: 'Can Pinterest Ads retarget previous website visitors?',
    a: 'Yes. Pinterest supports audience targeting using site visitors, customer lists, engagement audiences, and Actalike audiences.',
  },
  {
    q: 'How much should I budget for Pinterest Ads?',
    a: 'There is no universal budget that works for every business. The right media budget depends on the market, campaign objective, audience size, product or service, conversion value, competition, and available data. We recommend setting the test budget after reviewing the actual campaign requirements.',
  },
  {
    q: 'How is Pinterest different from Meta Ads?',
    a: 'Meta is primarily built around social discovery, engagement, and audience-based advertising. Pinterest combines visual discovery with search and planning behavior. That makes Pinterest particularly relevant for products, projects, occasions, and categories where customers may research or save ideas before buying. The right channel mix depends on the business and customer journey.',
  },
  {
    q: 'Can you manage Pinterest alongside Google Ads and Meta Ads?',
    a: 'Yes. Framecipher can coordinate Pinterest with Google Ads, Meta Ads, remarketing, SEO, and other paid channels so campaign objectives, tracking, landing pages, and audience strategies work together.',
  },
  {
    q: 'Does Pinterest work for service businesses?',
    a: 'It can, especially when the service is visual or connected to planning. Interior design, weddings, photography, beauty, travel, home improvement, events, and other visually driven services can be potential fits. We assess the market and category before recommending Pinterest as a primary acquisition channel.',
  },
  {
    q: 'Do you provide Pinterest SEO as well?',
    a: 'Yes, as a separate or combined service. Pinterest Ads and Pinterest SEO are different disciplines, but paid and organic strategies can be coordinated around related keyword, content, and landing-page themes.',
  },
  {
    q: 'Do you provide Pinterest Ads management from Bangladesh?',
    a: 'Yes. Framecipher is based in Dhaka and manages Pinterest Ads from Bangladesh for eligible advertiser accounts targeting supported Pinterest markets. We verify account eligibility and market availability before campaign launch because Pinterest advertising access varies by market and account setup.',
  },
  {
    q: 'Can a Bangladesh-based business target customers in the US, UK, Canada, or other international markets?',
    a: "It depends on the advertiser account, billing country, target market, and Pinterest's current advertising requirements. We assess eligibility before recommending the campaign structure.",
  },
  {
    q: 'How long does it take to see Pinterest Ads results?',
    a: 'Initial delivery data can appear soon after launch. Meaningful optimization takes longer and depends on spend, conversion volume, campaign objective, creative variety, and learning. We establish a baseline first and then use the data to guide optimization.',
  },
  {
    q: 'How much does Pinterest Ads Management Service cost?',
    a: "Framecipher's Pinterest Ads Management Service starts at ৳25,000 per month. Catalog and Shopping management starts at ৳40,000 per month, while Pinterest Creative Support starts at ৳15,000 per month. Advertising spend is separate from management fees.",
  },
  {
    q: 'Do you guarantee Pinterest Ads results?',
    a: 'No. We do not guarantee a fixed ROAS, CPA, CPC, conversion rate, or revenue outcome. We commit to correct setup, reliable measurement, disciplined testing, active optimization, and transparent reporting.',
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
