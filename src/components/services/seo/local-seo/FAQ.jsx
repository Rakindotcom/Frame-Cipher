'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const allLocalSeoFaqs = [
  {
    question: 'What is Local SEO?',
    answer:
      'Local SEO is the process of improving a business’s search visibility when customers look for relevant products, services, or locations within a specific geographic territory. It encompasses Google Business Profile optimization, localized on-page SEO, local content creation, citation consistency, review generation, local authority, and performance monitoring.',
  },
  {
    question: 'Does Local SEO only mean Google Maps optimization?',
    answer:
      'No. Google Maps is a vital component of local search, but customers also discover businesses through localized organic search results below the Map Pack. A complete local strategy addresses both Google Maps (the 3-Pack) and localized organic web rankings.',
  },
  {
    question: 'Do I need a physical storefront for Local SEO?',
    answer:
      'No. Service-area businesses (SABs) such as plumbers, electricians, cleaning contractors, and home services that travel to customers can also benefit from local SEO. The strategy reflects your operating model by configuring verified service radiuses while following Google’s address-hiding guidelines.',
  },
  {
    question: 'Can you optimize a service-area business?',
    answer:
      'Yes. The strategy focuses on service-to-location mapping, dedicated service pages, geographic radiuses, Google Business Profile configuration, local citations, and supporting website trust signals based on genuine service coverage.',
  },
  {
    question: 'Do I need a separate page for every city I serve?',
    answer:
      'Not necessarily. Creating thin, near-duplicate pages for every adjacent town can trigger search quality issues. We recommend dedicated city and area landing pages only when they provide unique, useful local information, real project photos, or distinct branch contact details.',
  },
  {
    question: 'Can you manage multiple Google Business Profiles?',
    answer:
      'Yes. Multi-location enterprises, franchises, and regional branch networks require centralized governance paired with location-specific profile optimization, category mapping, and branch-level reporting.',
  },
  {
    question: 'How do you generate Google reviews?',
    answer:
      'We help businesses implement policy-compliant customer feedback systems and direct review request workflows via email, SMS, or post-service follow-ups. We do not participate in fake reviews, review gating, or purchased review schemes.',
  },
  {
    question: 'How do you track Google Maps rankings?',
    answer:
      'Local visibility varies significantly across a city. We deploy geographic ranking analysis (geo-grid rank heatmaps) to examine multi-point visibility across neighborhoods and wards rather than relying on a single manual search.',
  },
  {
    question: 'How long does Local SEO take?',
    answer:
      'Initial improvements often emerge within 30 to 60 days as profile errors, categories, and citation inconsistencies are corrected. However, sustained dominance in competitive urban areas typically requires 3 to 6 months of continuous review acquisition and local authority building.',
  },
  {
    question: 'Can Local SEO guarantee a Google Maps #1 position?',
    answer:
      'No. No legitimate agency can control Google’s proprietary ranking algorithm or guarantee an absolute permanent #1 position. A professional strategy focuses on measurable optimization, geo-grid expansion, and driving real customer calls, directions, and bookings.',
  },
  {
    question: 'What is the Google Map Pack, and why does it matter?',
    answer:
      'The Google Map Pack is the prominent block of three local business listings appearing at the very top of Google Search results for location-based queries. It captures the vast majority of local mobile clicks, phone calls, and direction requests.',
  },
  {
    question: 'How is local SEO different from regular organic SEO?',
    answer:
      'Regular SEO focuses on broad national or global informational queries. Local SEO targets high-intent queries with geographic qualifiers (e.g. "near me", "in Dhaka", "best clinic in Gulshan") and heavily relies on proximity, physical address verification, and Google Business Profile signals.',
  },
]

export default function FAQ() {
  const resolvedFaqs = allLocalSeoFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Direct, transparent answers about Google Business Profile optimization, Map Pack rankings, reviews, and local search strategies."
      faqs={resolvedFaqs}
    />
  )
}
