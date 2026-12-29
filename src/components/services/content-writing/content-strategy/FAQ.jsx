'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const contentStrategyFaqs = [
  {
    q: 'What is a content strategy?',
    a: 'A content strategy is a plan that determines what content a business should create, who it should serve, why it matters, how different pieces connect, and how performance will be measured. It goes beyond maintaining a publishing calendar.',
  },
  {
    q: "What's the difference between a content strategy and a content calendar?",
    a: 'A content calendar organizes what gets published and when. A content strategy determines why those topics belong on the calendar, who they are for, what business goal they support, and how they connect to the broader content system.',
  },
  {
    q: 'Do you audit our existing content before creating a strategy?',
    a: 'Yes. The audit helps identify existing strengths, weaknesses, content gaps, overlap, outdated content, and opportunities before new priorities are selected.',
  },
  {
    q: 'Do you include keyword research?',
    a: 'Yes, when SEO is part of the engagement. We can map keyword themes and search intent to topics, content types, clusters, and priority pages.',
  },
  {
    q: 'Do you analyze competitor content?',
    a: 'Yes. Competitive content analysis can identify important topics, search-intent gaps, format opportunities, and areas where your content can differentiate.',
  },
  {
    q: 'Do you create content briefs?',
    a: 'Yes, depending on the scope. Content briefs can give writers clear direction around audience, intent, topics, structure, keywords, questions, entities, internal links, and other requirements.',
  },
  {
    q: 'Can you build a strategy around content we have already published?',
    a: 'Yes. Existing content is an important part of the strategy. We can identify content worth keeping, refreshing, expanding, consolidating, or deprioritizing.',
  },
  {
    q: 'Do you create content calendars?',
    a: 'Yes. The editorial calendar is built from the strategy and prioritized roadmap rather than being created independently.',
  },
  {
    q: 'Do you write the content too?',
    a: 'Yes. Framecipher can provide strategy and content execution, depending on your requirements. We can also create the strategy for your internal team to execute.',
  },
  {
    q: 'How often should a content strategy be reviewed?',
    a: 'Quarterly is a practical review rhythm for many businesses. The appropriate frequency depends on publishing volume, market changes, content performance, and business priorities.',
  },
  {
    q: 'Do you provide content strategy for businesses outside Bangladesh?',
    a: 'Yes. Framecipher works with businesses in Bangladesh as well as international markets, including the US, UK, Australia, Canada, and UAE.',
  },
  {
    q: 'How long does a content strategy take?',
    a: 'A content audit commonly takes around 1–2 weeks. A full strategy can require another 1–2 weeks depending on the size and complexity of the project.',
  },
  {
    q: 'Can content strategy improve SEO?',
    a: 'A strong strategy can help organize content around relevant search intent, topic relationships, competitive opportunities, and content priorities. However, rankings and traffic also depend on execution, website quality, authority, competition, technical SEO, links, and other market factors.',
  },
  {
    q: 'Can you create a content strategy for AI search and AEO?',
    a: 'Yes. Where relevant, we can incorporate question-based content opportunities, clear answer structures, entity relationships, topical coverage, and useful first-hand information into the broader strategy.',
  },
  {
    q: 'How much does content strategy cost?',
    a: 'Pricing depends on the audit scope, research depth, content library, number of markets, and ongoing support required. Framecipher offers strategy packages as well as custom engagements.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      items={contentStrategyFaqs}
    />
  )
}
