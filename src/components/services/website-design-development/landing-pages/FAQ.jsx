'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const faqs = [
  {
    question: "How is a landing page different from a regular website page?",
    answer: "A landing page is built around one single goal and has no navigation menu pulling visitors away from that action. A regular website page is part of a broader site structure meant for browsing multiple topics or products."
  },
  {
    question: "Can you connect the landing page to the ad platform we're using?",
    answer: "In most cases, yes, conversion tracking and pixel integration for common ad platforms is part of the build. Specific compatibility depends on the platform, so we confirm this during the initial consultation."
  },
  {
    question: "How fast can a landing page actually be built?",
    answer: "A single-offer page typically takes 3 to 5 days once copy and brand assets are ready. More complex pages with multiple integrations or A/B variants take up to 2 weeks."
  },
  {
    question: "Do you write the copy for the landing page too?",
    answer: "Landing page copywriting can be scoped in separately; this service covers strategy, design, and development. Let us know during consultation if you need copywriting included."
  },
  {
    question: "Do you build landing pages for clients outside Bangladesh?",
    answer: "Yes, we build landing pages for businesses across Bangladesh as well as internationally, including the US, UK, Australia, Canada, and UAE."
  },
  {
    question: "Can you build landing pages for Google Ads and Meta Ads?",
    answer: "Yes. We can structure landing pages around the traffic source, campaign message, audience, and conversion goal. Tracking setup can also be included where technically supported."
  },
  {
    question: "Can you integrate Meta Pixel, GA4, or Google Ads tracking?",
    answer: "Yes, relevant analytics, pixels, and conversion events can be implemented based on your campaign platforms and project scope."
  },
  {
    question: "Can you create A/B test variants?",
    answer: "Yes, A/B test-ready structures or additional variants can be included when the campaign requires experimentation. The exact testing setup depends on the tools and scope."
  },
  {
    question: "Do you provide landing page copywriting?",
    answer: "Landing page copywriting can be included as part of the project scope. We can also work with your existing copy and structure it for the landing-page experience."
  },
  {
    question: "Can you connect the landing page to our CRM?",
    answer: "Yes, supported CRM and marketing platforms can be connected to lead forms when the required integration method or API is available."
  },
  {
    question: "Can you build landing pages for international campaigns?",
    answer: "Yes. We build landing pages for businesses targeting Bangladesh as well as international markets, adapting messaging, traffic-source requirements, language, and campaign objectives as needed."
  }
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
