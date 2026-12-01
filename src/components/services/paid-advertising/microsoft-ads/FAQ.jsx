'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    q: 'What is a Microsoft Ads Management Service?',
    a: 'A Microsoft Ads Management Service covers the strategy, setup, targeting, tracking, optimization, and reporting required to run Microsoft Advertising campaigns. Framecipher manages Microsoft Search, Shopping, audience campaigns, LinkedIn Profile Targeting, remarketing, conversion tracking, and ongoing optimization around business goals.',
  },
  {
    q: 'Is Microsoft Ads worth running if we already use Google Ads?',
    a: 'It can be, when Microsoft has meaningful search demand for your market and category. For some businesses, Microsoft Ads can provide incremental search reach and additional conversions alongside Google Ads. The opportunity depends on the target market, search volume, audience, budget, and business model.',
  },
  {
    q: 'Is Microsoft Ads the same as Bing Ads?',
    a: 'Microsoft Ads is the broader advertising platform. Bing is one of the key search environments within Microsoft\'s advertising ecosystem, alongside partner distribution and other Microsoft advertising properties.',
  },
  {
    q: 'Do you manage Bing Ads?',
    a: 'Yes. Microsoft Ads includes campaigns that reach users searching on Bing and Microsoft\'s wider search network.',
  },
  {
    q: 'Is LinkedIn Profile Targeting the same as LinkedIn Ads?',
    a: 'No. LinkedIn Profile Targeting is a Microsoft Advertising capability that uses professional profile information such as company, industry, and job function to refine eligible Microsoft advertising campaigns. It is different from advertising directly inside the LinkedIn feed.',
  },
  {
    q: 'What LinkedIn targeting options are available?',
    a: 'Depending on campaign type and market availability, Microsoft Advertising supports professional targeting signals such as company, industry, job function, and Job Seniority.',
  },
  {
    q: 'Can you import our Google Ads account?',
    a: 'Yes. Microsoft Advertising provides an official Google Ads import workflow. We use it when appropriate, then review and adapt the imported campaigns before launch.',
  },
  {
    q: 'Do you provide Microsoft Shopping Ads management?',
    a: 'Yes. We can manage Microsoft Shopping campaigns, product feeds, product-group structure, ecommerce tracking, performance monitoring, and ongoing optimization where the required features are available.',
  },
  {
    q: 'Do you manage Microsoft Audience Ads and remarketing?',
    a: 'Yes. We can support audience campaigns, remarketing, audience exclusions, and other available audience strategies based on the campaign objective and account setup.',
  },
  {
    q: 'Do you manage Performance Max on Microsoft Ads?',
    a: 'Yes. We can manage Performance Max campaigns where the campaign objective, conversion data, assets, and account setup make the format appropriate. Microsoft describes Performance Max as an AI-powered campaign solution designed to optimize across Microsoft inventory.',
  },
  {
    q: 'What is AI Max for Search?',
    a: 'AI Max for Search is a Microsoft Advertising capability that brings AI-powered features into standard Search campaigns, including search-term matching, text customization, and final URL expansion. Availability and controls can vary by campaign and market.',
  },
  {
    q: 'Do you set up UET and conversion tracking?',
    a: 'Yes. We can configure Universal Event Tracking, conversion goals, events, and related remarketing requirements. Microsoft describes UET as a core component for conversion tracking and remarketing.',
  },
  {
    q: 'How much does Microsoft Ads management cost?',
    a: "Framecipher's Microsoft Ads management starts at ৳20,000 per month for standard management. Full-account management starts at ৳30,000 per month, while Google Ads migration starts at ৳15,000 one time, plus the applicable management fee. Ad spend is separate.",
  },
  {
    q: 'Do you manage Microsoft Ads outside Bangladesh?',
    a: 'Yes. Framecipher manages campaigns for businesses targeting Bangladesh as well as international markets such as the US, UK, Australia, Canada, UAE, and other eligible markets.',
  },
  {
    q: 'How long does Microsoft Ads setup take?',
    a: 'Most initial setups take around one to two weeks. Migration, Shopping, tracking, multi-market, and more complex campaigns may require additional preparation.',
  },
  {
    q: 'Do you guarantee Microsoft Ads results?',
    a: 'No. We do not guarantee a specific CPC, CPA, conversion rate, traffic volume, or revenue outcome. We commit to proper setup, accurate tracking, structured optimization, transparent reporting, and recommendations based on actual campaign data.',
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
