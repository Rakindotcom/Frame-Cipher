'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    q: 'What is a TikTok Ads Management Service?',
    a: 'A TikTok Ads Management Service handles the strategy, setup, creative coordination, targeting, tracking, optimization, and reporting required to run paid advertising campaigns on TikTok. Framecipher manages these activities around business objectives such as sales, leads, website conversions, app growth, and customer acquisition.',
  },
  {
    q: 'How much does TikTok Ads management cost?',
    a: "Framecipher's TikTok Ads management starts at ৳30,000 per month for standard campaign management. The final fee depends on creative volume, campaign complexity, creator requirements, ecommerce setup, number of markets, and reporting needs. Ad spend is separate from the management fee.",
  },
  {
    q: 'Do I need TikTok videos before starting ads?',
    a: 'Not necessarily. We can work with existing content, develop new native-style concepts, coordinate UGC, or plan creator content depending on your campaign requirements. However, having enough creative variation is important for structured testing.',
  },
  {
    q: 'Do you provide UGC and creator content?',
    a: 'Yes. We can support UGC planning, creator briefing, content requirements, usage-rights coordination, and Spark Ads setup. Creator selection is based on campaign relevance and content quality rather than follower count alone.',
  },
  {
    q: 'What are Spark Ads?',
    a: 'Spark Ads allow eligible organic TikTok posts or creator content to be used in paid advertising while retaining the original post identity and associated engagement elements. We use them when existing organic or creator content provides a strong foundation for paid distribution.',
  },
  {
    q: 'Do you manage Smart+ campaigns?',
    a: 'Yes. We can manage Smart+ campaigns where they are appropriate for the campaign objective and account. TikTok currently provides Smart+ solutions across several performance objectives and allows certain campaign settings to be controlled manually depending on the campaign and account.',
  },
  {
    q: 'Can you manage TikTok Shop Ads?',
    a: 'Yes, where TikTok Shop and the relevant advertising features are available for the client\'s market and account. TikTok Shop is currently limited to selected markets, so we verify eligibility before including Shop-specific services in a campaign plan.',
  },
  {
    q: 'Can Bangladesh businesses run TikTok Ads?',
    a: 'TikTok advertising availability and specific campaign features depend on the account, registration market, targeting options, and current platform availability. We verify the available advertising setup before launching a Bangladesh campaign rather than assuming every TikTok feature is available locally.',
  },
  {
    q: 'Do you manage TikTok Ads outside Bangladesh?',
    a: 'Yes. Framecipher works with businesses targeting markets including the US, UK, Australia, Canada, UAE, and other eligible markets. Campaign structure, creative, audience strategy, and measurement are adapted to the target market.',
  },
  {
    q: 'Do you set up the TikTok Pixel and Events API?',
    a: 'Yes. We can configure TikTok Pixel, Events API, events, parameters, and related measurement requirements. Where appropriate, Pixel and Events API can be used together to improve the reliability of data shared with TikTok.',
  },
  {
    q: 'How long does it take to launch a TikTok Ads campaign?',
    a: 'Most initial setups take around one to two weeks, depending on tracking, creative production, account access, website or app requirements, and approval time. More complex creator, ecommerce, or multi-market campaigns may require additional preparation.',
  },
  {
    q: 'Do you guarantee TikTok Ads results?',
    a: 'No agency can reliably guarantee a specific ROAS, CPA, conversion rate, or viral outcome. We instead commit to proper setup, structured testing, transparent reporting, and ongoing optimization based on campaign data.',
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
