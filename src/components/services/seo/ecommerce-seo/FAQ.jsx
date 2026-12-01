'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const promptFaqs = [
  {
    question: 'What is ecommerce SEO?',
    answer: 'Ecommerce SEO is the process of improving an online store so its products, categories, and supporting content can appear for relevant searches. It combines keyword research, product and category optimization, technical SEO, site architecture, internal linking, content, structured data, and performance analysis.',
  },
  {
    question: 'How is ecommerce SEO different from regular SEO?',
    answer: 'Ecommerce SEO must account for product catalogs, category structures, product variants, filters, inventory changes, duplicate URLs, and commercial search intent. A smaller business website usually has fewer of these catalog and indexation challenges.',
  },
  {
    question: 'Do you optimize every product page?',
    answer: 'Not necessarily. We prioritize pages based on search demand, product value, business goals, existing visibility, and catalog size. For large stores, we also create scalable optimization systems instead of treating every URL as a separate project.',
  },
  {
    question: 'Can you fix duplicate content on Shopify or WooCommerce?',
    answer: 'Yes, depending on the cause. We can investigate duplicate product URLs, variants, filters, parameters, category structures, canonical signals, and other sources of duplication. The appropriate solution depends on your platform and technical implementation.',
  },
  {
    question: 'Does product schema guarantee rich results?',
    answer: 'No. Structured data helps search engines understand eligible product information. Search engines still decide whether and how enhanced search features appear. We focus on accurate implementation and validation rather than promising a specific SERP appearance.',
  },
  {
    question: 'Do you provide SEO for Shopify and WooCommerce stores?',
    answer: 'Yes. We work with Shopify, WooCommerce, and custom ecommerce platforms. The strategy is adapted to your platform\'s technical structure and your store\'s requirements.',
  },
  {
    question: 'Can you handle a large ecommerce catalog?',
    answer: 'Yes. Large catalogs require a scalable approach to architecture, crawling, indexation, internal linking, templates, and page prioritization. We structure the SEO strategy around catalog size and technical complexity.',
  },
  {
    question: 'Do you provide ecommerce SEO outside Bangladesh?',
    answer: 'Yes. We support ecommerce businesses targeting Bangladesh and international markets, including the USA, UK, Australia, Canada, and UAE. International projects may require additional work around country targeting, language, hreflang, regional search intent, and site architecture.',
  },
  {
    question: 'How do you measure ecommerce SEO success?',
    answer: 'We look beyond keyword rankings. Depending on the available analytics data, we monitor organic visibility, clicks, CTR, product and category performance, conversions, and organic revenue.',
  },
  {
    question: 'Can you guarantee more ecommerce sales through SEO?',
    answer: 'No fixed sales or revenue amount can be guaranteed through SEO. Search demand, competition, pricing, product quality, conversion rate, seasonality, and other factors affect ecommerce sales. Our focus is on improving organic visibility and the search-to-purchase journey while measuring business outcomes where reliable data is available.',
  },
]

export default function FAQ() {
  const resolvedFaqs = promptFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Clear, honest answers about our ecommerce SEO methodology, platform support, and commercial performance metrics."
      faqs={resolvedFaqs}
    />
  )
}
