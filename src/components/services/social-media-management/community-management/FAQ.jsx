'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const communityFaqs = [
  {
    question: 'What is Community Management Service?',
    answer:
      'Community Management Service is the ongoing management of audience interactions across social and relevant review platforms. It can include comments, DMs, reviews, moderation, social listening, proactive engagement, escalation, and reporting.',
  },
  {
    question: 'What is the difference between community management and social media management?',
    answer:
      'Community management focuses primarily on audience interaction, response, moderation, feedback, and relationship building.\n\nSocial media management is broader and may include strategy, content creation, publishing, community management, reporting, and platform optimization.',
  },
  {
    question: 'Do you manage comments and direct messages?',
    answer:
      'Yes. Comment and direct message management can be included for the platforms covered by your selected scope.',
  },
  {
    question: 'Do you respond to negative comments?',
    answer:
      'Yes. We can respond to legitimate negative feedback professionally and according to your approved response guidelines.\n\nSerious or sensitive issues can be escalated to your team instead of being handled with a generic public reply.',
  },
  {
    question: 'Can you manage Google reviews?',
    answer:
      'Yes. Google Business Profile review management can be included where the required access and scope are available.\n\nGoogle allows verified businesses and authorized managers to respond to customer reviews.',
  },
  {
    question: 'Do you delete negative reviews?',
    answer:
      "No. We do not remove legitimate criticism simply because it is negative.\n\nIf content appears to violate a platform's policies, we can help identify and report it through the appropriate process.",
  },
  {
    question: 'What happens when a customer asks something only our team can answer?',
    answer:
      'We escalate the conversation according to the agreed workflow.\n\nYour designated team can provide the required information or resolution, while we can track the escalation where that is included in the scope.',
  },
  {
    question: 'Do you provide 24/7 community management?',
    answer:
      'Coverage depends on your selected plan and agreed operating hours.\n\nWe do not promise 24/7 coverage unless it is specifically included in your proposal.',
  },
  {
    question: 'Do you manage communities on Facebook, Instagram, LinkedIn, TikTok, and YouTube?',
    answer:
      'Yes. Platform coverage can include Facebook, Instagram, LinkedIn, TikTok, and YouTube, depending on your selected scope.',
  },
  {
    question: 'Can community management be bundled with social media management?',
    answer:
      "Yes.\n\nCommunity management can be provided as a standalone service or coordinated with Framecipher's broader social media management, platform management, and content strategy services.",
  },
  {
    question: 'Do you provide community management outside Bangladesh?',
    answer:
      'Yes. We work with businesses serving Bangladesh and international markets including the US, UK, Australia, Canada, and UAE.',
  },
  {
    question: 'How quickly can you start?',
    answer:
      'After the scope, access, response guidelines, escalation process, and required approvals are confirmed, the initial setup can typically begin within the first week.\n\nThe exact timeline depends on the number of platforms and complexity of the engagement.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions About Community Management"
      faqs={communityFaqs}
    />
  )
}
