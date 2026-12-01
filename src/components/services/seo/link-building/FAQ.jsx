'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const allLinkBuildingFaqs = [
  {
    question: 'What is off-page SEO?',
    answer:
      'Off-page SEO refers to activities performed outside your website that can support its visibility, authority, reputation, and discovery. Link building is one major part of off-page SEO, but the broader work can also include digital PR, relevant citations, brand mentions, and other authority-building activities.',
  },
  {
    question: 'What is link building?',
    answer:
      'Link building is the process of earning or acquiring relevant external links that point from other websites to your website. The quality and context of those links matter far more than simply increasing the total number of backlinks.',
  },
  {
    question: 'Do you buy backlinks?',
    answer:
      'No. We do not use bulk backlink packages, link networks (PBNs), automated link creation, or mass placements designed primarily to manipulate rankings. Google’s spam policies specifically identify buying or selling links for ranking purposes as link spam.',
  },
  {
    question: 'How do you decide whether a website is worth targeting?',
    answer:
      'We consider topical relevance, editorial quality, audience fit, organic visibility where available, geographic relevance, outbound-link behavior, content standards, and potential placement context. A high third-party authority score alone is not enough.',
  },
  {
    question: 'Do you use guest posting?',
    answer:
      'Yes, where guest content genuinely fits the publication and audience. We develop useful content and pursue editorial opportunities instead of creating thin articles solely to insert backlinks.',
  },
  {
    question: 'How many backlinks do I need each month?',
    answer:
      'There is no reliable universal number. The appropriate campaign scope depends on your industry, competitors, current backlink profile, target pages, publisher opportunities, content assets, and market. We focus on relevant opportunities rather than setting an arbitrary backlink quota.',
  },
  {
    question: 'Can you build links to service and product pages?',
    answer:
      'Yes. Where the context supports it, backlinks can point to service pages, product or category pages, research assets, guides, and other valuable resources. We decide the destination based on relevance instead of sending every link to the homepage.',
  },
  {
    question: 'Do you build local backlinks in Bangladesh?',
    answer:
      'Yes. Depending on the business, this can include relevant Bangladeshi directories, industry organizations, local publications, regional websites, and other appropriate sources. The exact opportunity set depends on the business and location.',
  },
  {
    question: 'How do you measure link-building results?',
    answer:
      'We track earned links, referring domains, target pages, placement coverage, referral traffic where available, and organic search metrics such as impressions and clicks. Where conversion tracking exists, we also review leads, enquiries, sales, or other business outcomes.',
  },
  {
    question: 'What happens if my website already has spammy backlinks?',
    answer:
      'We review the existing backlink profile and separate ordinary low-quality or irrelevant links from links that may warrant further action. We do not automatically classify every unwanted link as harmful. Where a genuine artificial-link issue exists, we assist with removal outreach and provide disavow guidance where warranted in line with Google recommendations.',
  },
  {
    question: 'How long does link building take?',
    answer:
      'Link acquisition usually takes place over time because publisher research, outreach, editorial review, content creation, and publication happen on different schedules. The right campaign length depends on the industry, market, content requirements, competition, and available opportunities.',
  },
  {
    question: 'Do you guarantee Google rankings?',
    answer:
      'No. Search rankings depend on many factors beyond backlinks, so no responsible agency can guarantee a specific Google position from link building alone. We focus on building relevant authority and reporting the work and performance transparently.',
  },
  {
    question: 'Do you guarantee placement on specific high-authority sites?',
    answer:
      'No. Publication decisions belong to the sites we pitch, not to us. We pursue genuinely relevant, high-quality targets, but final acceptance is always the publisher’s call. What we guarantee is genuine, manual outreach to relevant sites rather than manufactured placements.',
  },
]

export default function FAQ() {
  const resolvedFaqs = allLinkBuildingFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Common questions about off-page SEO, link building methods, timelines, pricing, and campaign expectations."
      faqs={resolvedFaqs}
    />
  )
}
