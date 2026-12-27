'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const tiktokFaqs = [
  {
    question: 'What Does a TikTok Management Service Include?',
    answer:
      'A TikTok Management Service can include strategy, audience research, content planning, video production, TikTok SEO, publishing, community management, trend research, creator coordination, reporting, testing, and ongoing optimization. The exact scope depends on the selected plan.',
  },
  {
    question: 'How Much Does TikTok Management Cost in Bangladesh?',
    answer:
      "Framecipher's TikTok management plans start at ৳25,000 per month. Our Growth plan is ৳40,000 per month, while larger or combined organic and paid programs are customized according to scope.",
  },
  {
    question: 'How Many TikTok Videos Should a Business Post Each Week?',
    answer:
      'There is no universal number that works for every business. The right publishing frequency depends on your production capacity, content quality, audience, goals, and available resources. Our Standard plan includes 8 videos per month. Growth includes 16 videos per month.',
  },
  {
    question: 'Do You Create TikTok Videos?',
    answer:
      'Yes. Our TikTok management service can include short-form video concepts, scripting, hooks, editing, captions, on-screen text, and other agreed production requirements. Filming requirements are discussed separately when needed.',
  },
  {
    question: 'Do You Write TikTok Scripts?',
    answer:
      'Yes. We can develop scripts, talking points, hooks, educational structures, product demonstrations, founder-led content, and other formats based on the agreed strategy.',
  },
  {
    question: 'Do You Provide TikTok SEO?',
    answer:
      'Yes. Our TikTok SEO approach includes topic research, search-aware content planning, captions, relevant terminology, on-screen context, profile optimization, pinned-content planning, and discoverability improvements. We do not promise specific rankings because TikTok visibility depends on platform and audience behavior.',
  },
  {
    question: 'Do You Manage TikTok Comments and DMs?',
    answer:
      'Yes. Community management can include comment monitoring, responses, customer questions, and DM handling within the selected scope. Response volume, monitoring frequency, and escalation procedures are defined in your service plan.',
  },
  {
    question: 'Do You Research TikTok Trends?',
    answer:
      'Yes. We monitor relevant trends, formats, topics, sounds, and cultural opportunities. We then decide which opportunities fit your brand and audience. We do not recommend copying every trend simply because it is popular.',
  },
  {
    question: 'Do I Need to Provide Video Footage?',
    answer:
      'Not always. Depending on your plan, we can work with existing footage, client-supplied assets, creator content, UGC, planned production, or edited raw footage. If on-location filming is required, the production scope is agreed separately.',
  },
  {
    question: 'Can You Film TikTok Content for My Business?',
    answer:
      'Filming availability depends on location and project requirements. For Bangladesh-based production, we can discuss filming requirements, locations, talent, equipment, and production scope during onboarding. For international businesses, remote production, supplied footage, creator content, or other agreed production models may be used.',
  },
  {
    question: 'Can You Manage an Existing TikTok Account?',
    answer:
      'Yes. We can manage an existing TikTok account without requiring you to start over. We first review the current profile, content history, audience, performance, and positioning before recommending changes. Existing account data can help inform the new content strategy.',
  },
  {
    question: 'Do You Manage TikTok LIVE?',
    answer:
      'TikTok LIVE support can be included where the account and market are eligible, and the service scope requires it. Our standard support focuses on planning, content preparation, promotional content, talking points, and audience-question planning. Full LIVE hosting, technical production, or real-time moderation can be scoped separately.',
  },
  {
    question: 'Do You Manage TikTok Shop?',
    answer:
      'TikTok Shop support can be discussed for eligible markets and businesses. Depending on the agreed scope, this may include Shop-focused content planning, product content, creator or affiliate coordination, and promotional content. The exact service depends on market availability, account eligibility, product requirements, and the agreed scope.',
  },
  {
    question: 'Do You Manage TikTok Ads?',
    answer:
      'Yes, but TikTok Ads Management is separate from standard organic TikTok management. We can coordinate organic content with paid campaigns when both services are included. Ad spend is separate from management fees.',
  },
  {
    question: 'Can You Manage TikTok for Businesses Outside Bangladesh?',
    answer:
      'Yes. Framecipher supports businesses targeting international markets, including the US, UK, Australia, Canada, and UAE. Content strategy is adapted to the target market, audience, language, cultural context, and business objectives.',
  },
  {
    question: 'How Long Does TikTok Management Take to Start?',
    answer:
      'After onboarding and receiving the required account and brand information, we begin with an account and business review. The first strategy and content cycle is then prepared according to the agreed scope and approval process.',
  },
  {
    question: 'What Do You Need From Me Before TikTok Management Starts?',
    answer:
      'Depending on the project, we may request TikTok account access, brand guidelines, product or service information, existing content assets, target audience information, website or landing-page information, previous performance data, brand references, and a content approval contact. We keep the onboarding requirements relevant to the actual scope.',
  },
  {
    question: 'How Does the TikTok Content Approval Process Work?',
    answer:
      'We define the approval process during onboarding. Depending on the selected workflow, content may be reviewed before publishing or managed through an agreed pre-approved content framework. The service scope defines revision rounds, approval deadlines, and publishing responsibilities.',
  },
  {
    question: 'Do You Guarantee TikTok Followers or Viral Videos?',
    answer:
      'No. We do not guarantee follower numbers, views, viral videos, or specific TikTok visibility. We focus on strategy, content quality, consistent publishing, community management, measurement, testing, and continuous optimization.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : tiktokFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions About TikTok Management"
      faqs={resolvedFaqs}
    />
  )
}
