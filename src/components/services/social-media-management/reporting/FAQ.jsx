'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const reportingFaqs = [
  {
    question: 'What is a Monthly Reporting & Analytics Service?',
    answer:
      'It is an ongoing service that collects, organizes, analyzes, and interprets social media performance data on a monthly basis.\n\nThe objective is to understand what happened, why it happened, and what should change next.',
  },
  {
    question: 'What is included in a monthly social media report?',
    answer:
      'Depending on your scope, a report can include KPI performance, platform performance, audience growth, content analysis, campaign performance, organic vs paid analysis, community metrics, website activity, conversion data where available, and strategic recommendations.',
  },
  {
    question: 'Can you report on multiple social media platforms?',
    answer:
      'Yes.\n\nReporting can consolidate relevant data from Facebook, Instagram, LinkedIn, TikTok, YouTube, and other agreed platforms where the required analytics access is available.',
  },
  {
    question: "Can you provide reporting if you don't manage our social media?",
    answer:
      'Yes.\n\nStandalone reporting is available for businesses that manage their social media internally or use another service provider.',
  },
  {
    question: 'Do you track followers and engagement?',
    answer:
      'Yes.\n\nAudience growth and engagement can be included, but they are interpreted alongside other relevant metrics rather than treated as the only indicators of success.',
  },
  {
    question: 'Do you track website traffic and conversions from social media?',
    answer:
      'Where the required website analytics, campaign tracking, and conversion setup are available, relevant website traffic and conversion actions can be included.\n\nAttribution limitations are clearly identified.',
  },
  {
    question: 'Do you compare Facebook, Instagram, TikTok, LinkedIn, and YouTube?',
    answer:
      "Yes, but not by simply putting every platform's numbers into one ranking.\n\nWe compare relevant performance within platform-specific context and then provide a broader view of how the channels contribute to the business.",
  },
  {
    question: 'Do you include competitor analysis?',
    answer:
      'Competitive context can be included in advanced reporting where reliable and relevant data is available.\n\nBecause competitor platforms generally do not expose all of their internal analytics, competitor analysis focuses on observable and defensible information rather than invented precision.',
  },
  {
    question: 'Do you analyze which content performed best?',
    answer:
      'Yes.\n\nWe can identify top and underperforming content by relevant formats, topics, campaigns, content pillars, and other available dimensions.',
  },
  {
    question: 'Do you report on paid and organic social separately?',
    answer:
      'Yes, where paid campaign data is available.\n\nThis helps distinguish organic performance from paid distribution and understand how the two contribute to overall social activity.',
  },
  {
    question: 'How often will we receive the report?',
    answer:
      'The primary service is monthly reporting.\n\nQuarterly deep-dives and one-time analyses can also be scoped where appropriate.',
  },
  {
    question: 'Can you explain the report to our team?',
    answer:
      'Yes.\n\nA report walkthrough can be included depending on the selected plan and scope.',
  },
  {
    question: 'Do you provide reporting for businesses outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher supports businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      faqs={reportingFaqs}
    />
  )
}
