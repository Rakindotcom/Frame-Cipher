'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'What Does a TikTok Management Service Include?',
    answer:
      'A TikTok Management Service can include strategy, audience research, content planning, video production, TikTok SEO, publishing, community management, trend research, creator coordination, reporting, testing, and ongoing optimization.\n\nThe exact scope depends on the selected plan.',
  },
  {
    question: 'How Much Does TikTok Management Cost in Bangladesh?',
    answer:
      'Framecipher\'s TikTok management plans start at ৳25,000 per month.\n\nOur Growth plan is ৳40,000 per month, while larger or combined organic and paid programs are customized according to scope.',
  },
  {
    question: 'How Many TikTok Videos Should a Business Post Each Week?',
    answer:
      'There is no universal number that works for every business.\n\nThe right publishing frequency depends on your production capacity, content quality, audience, goals, and available resources.\n\nOur Standard plan includes 8 videos per month. Growth includes 16 videos per month.',
  },
  {
    question: 'Do You Create TikTok Videos?',
    answer:
      'Yes.\n\nOur TikTok management service can include short-form video concepts, scripting, hooks, editing, captions, on-screen text, and other agreed production requirements.\n\nFilming requirements are discussed separately when needed.',
  },
  {
    question: 'Do You Write TikTok Scripts?',
    answer:
      'Yes.\n\nWe can develop scripts, talking points, hooks, educational structures, product demonstrations, founder-led content, and other formats based on the agreed strategy.',
  },
  {
    question: 'Do You Provide TikTok SEO?',
    answer:
      'Yes.\n\nOur TikTok SEO approach includes topic research, search-aware content planning, captions, relevant terminology, on-screen context, profile optimization, pinned-content planning, and discoverability improvements.\n\nWe do not promise specific rankings because TikTok visibility depends on platform and audience behavior.',
  },
  {
    question: 'Do You Manage TikTok Comments and DMs?',
    answer:
      'Yes.\n\nCommunity management can include comment monitoring, responses, customer questions, and DM handling within the selected scope.\n\nResponse volume, monitoring frequency, and escalation procedures are defined in your service plan.',
  },
  {
    question: 'Do You Research TikTok Trends?',
    answer:
      'Yes.\n\nWe monitor relevant trends, formats, topics, sounds, and cultural opportunities.\n\nWe then decide which opportunities fit your brand and audience.\n\nWe do not recommend copying every trend simply because it is popular.',
  },
  {
    question: 'Do I Need to Provide Video Footage?',
    answer:
      'Not always.\n\nDepending on your plan, we can work with existing footage, client-supplied assets, creator content, UGC, planned production, and edited raw footage.\n\nIf on-location filming is required, the production scope is agreed separately.',
  },
  {
    question: 'Can You Film TikTok Content for My Business?',
    answer:
      'Filming availability depends on location and project requirements.\n\nFor Bangladesh-based production, we can discuss filming requirements, locations, talent, equipment, and production scope during onboarding.\n\nFor international businesses, remote production, supplied footage, creator content, or other agreed production models may be used.',
  },
  {
    question: 'Can You Manage an Existing TikTok Account?',
    answer:
      'Yes.\n\nWe can manage an existing TikTok account without requiring you to start over.\n\nWe first review the current profile, content history, audience, performance, and positioning before recommending changes.\n\nExisting account data can help inform the new content strategy.',
  },
  {
    question: 'Do You Manage TikTok LIVE?',
    answer:
      'TikTok LIVE support can be included where the account and market are eligible, and the service scope requires it.\n\nOur standard support focuses on planning, content preparation, promotional content, talking points, and audience-question planning.\n\nFull LIVE hosting, technical production, or real-time moderation can be scoped separately.',
  },
  {
    question: 'Do You Manage TikTok Shop?',
    answer:
      'TikTok Shop support can be discussed for eligible markets and businesses.\n\nDepending on the agreed scope, this may include Shop-focused content planning, product content, creator or affiliate coordination, and promotional content.\n\nThe exact service depends on market availability, account eligibility, product requirements, and the agreed scope.',
  },
  {
    question: 'Do You Manage TikTok Ads?',
    answer:
      'Yes, but TikTok Ads Management is separate from standard organic TikTok management.\n\nWe can coordinate organic content with paid campaigns when both services are included.\n\nAd spend is separate from management fees.',
  },
  {
    question: 'Can You Manage TikTok for Businesses Outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher supports businesses targeting international markets, including the US, UK, Australia, Canada, and UAE.\n\nContent strategy is adapted to the target market, audience, language, cultural context, and business objectives.',
  },
  {
    question: 'How Long Does TikTok Management Take to Start?',
    answer:
      'After onboarding and receiving the required account and brand information, we begin with an account and business review.\n\nThe first strategy and content cycle is then prepared according to the agreed scope and approval process.',
  },
  {
    question: 'What Do You Need From Me Before TikTok Management Starts?',
    answer:
      'Depending on the project, we may request TikTok account access, brand guidelines, product or service information, existing content assets, target audience information, website or landing-page information, previous performance data, brand references, and a content approval contact.\n\nWe keep the onboarding requirements relevant to the actual scope.',
  },
  {
    question: 'How Does the TikTok Content Approval Process Work?',
    answer:
      'We define the approval process during onboarding.\n\nDepending on the selected workflow, content may be reviewed before publishing or managed through an agreed pre-approved content framework.\n\nThe service scope defines revision rounds, approval deadlines, and publishing responsibilities.',
  },
  {
    question: 'Do You Guarantee TikTok Followers or Viral Videos?',
    answer:
      'No.\n\nWe do not guarantee follower numbers, views, viral videos, or specific TikTok visibility.\n\nWe focus on strategy, content quality, consistent publishing, community management, measurement, testing, and continuous optimization.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : fallbackFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
