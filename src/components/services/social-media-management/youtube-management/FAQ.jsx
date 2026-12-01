'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    question: 'What Does a YouTube Management Service Include?',
    answer:
      'YouTube management can include channel strategy, content planning, scripting, video production, editing, YouTube SEO, thumbnails, publishing, Shorts, community management, analytics, and ongoing optimization.\n\nThe exact scope depends on the selected package.',
  },
  {
    question: 'How Much Does YouTube Management Cost in Bangladesh?',
    answer:
      'Framecipher\'s YouTube management plans start at ৳30,000 per month for the Standard package.\n\nGrowth management is ৳50,000 per month, while larger or more specialized channels can receive a custom proposal.',
  },
  {
    question: 'Do You Create YouTube Videos?',
    answer:
      'Yes.\n\nVideo production and editing can be included within the agreed service scope.\n\nThe exact production requirements depend on the package and the type of content you need.',
  },
  {
    question: 'Do You Write YouTube Scripts?',
    answer:
      'Yes.\n\nScript development can be included for suitable content formats.\n\nWe structure scripts around the topic, audience, video objective, and intended viewer experience.',
  },
  {
    question: 'Do You Design YouTube Thumbnails?',
    answer:
      'Yes.\n\nThumbnail design is included in our management packages according to the agreed monthly content volume.',
  },
  {
    question: 'Do You Provide YouTube SEO?',
    answer:
      'Yes.\n\nYouTube SEO can include topic research, titles, descriptions, relevant metadata, content optimization, playlists, and other discovery-focused improvements.',
  },
  {
    question: 'Do You Manage YouTube Shorts?',
    answer:
      'Yes.\n\nShorts can be included through repurposing, dedicated Shorts production, or a custom content strategy depending on the package.',
  },
  {
    question: 'Do You Optimize Existing YouTube Videos?',
    answer:
      'Yes.\n\nWe can audit existing videos and identify opportunities involving titles, thumbnails, descriptions, organization, content connections, and other relevant optimization areas.',
  },
  {
    question: 'Can You Manage an Existing YouTube Channel?',
    answer:
      'Yes.\n\nWe can work with existing channels as well as new channels.\n\nExisting channels typically begin with an audit so we understand the current content, audience, performance, and opportunities.',
  },
  {
    question: 'Do You Manage YouTube Comments?',
    answer:
      'Community management can be included depending on the selected package.\n\nThe scope can cover comment monitoring, responses, audience questions, and community feedback.',
  },
  {
    question: 'Do You Manage YouTube Playlists?',
    answer:
      'Yes.\n\nPlaylist planning and organization can be included as part of channel management.',
  },
  {
    question: 'Do You Manage YouTube Ads?',
    answer:
      'YouTube Ads are a separate paid advertising service from organic YouTube management.\n\nThey can be coordinated with your organic strategy when paid media management is included in the project scope.',
  },
  {
    question: 'Can You Manage YouTube Channels Outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher works with businesses targeting international markets, including the US, UK, Australia, Canada, and UAE.',
  },
  {
    question: 'Do You Need Me to Provide Video Footage?',
    answer:
      'It depends on the production scope.\n\nYou may provide existing footage, recordings, product materials, screen recordings, or other assets.\n\nFull production requirements can also be scoped separately.',
  },
  {
    question: 'Can You Film Videos for My Business?',
    answer:
      'Filming requirements can be discussed as part of a custom production scope.\n\nLocation, travel, equipment, talent, studio requirements, and production complexity can affect the final quotation.',
  },
  {
    question: 'How Long Does YouTube Management Take to Start?',
    answer:
      'Initial setup and the first content batch can typically take around 2–3 weeks, depending on strategy, content requirements, production, and client approvals.',
  },
  {
    question: 'Do You Guarantee YouTube Views or Subscribers?',
    answer:
      'No.\n\nWe do not guarantee specific views, subscribers, rankings, viral results, leads, or revenue.\n\nWe control the strategy, production, optimization, publishing, and reporting work. Audience response and platform distribution cannot be guaranteed.',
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
