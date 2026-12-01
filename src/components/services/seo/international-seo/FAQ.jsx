'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const completeFaqs = [
  {
    question: 'What is international SEO?',
    answer: 'International SEO is the process of optimizing a website to reach users in different countries, regions, or languages. It combines technical SEO, site architecture, hreflang, keyword research, localization, content, authority building, and market-level performance analysis.',
  },
  {
    question: 'Do I need international SEO if my website is already ranking?',
    answer: 'A website can rank well in one market while having limited visibility in another. International SEO helps determine whether your structure, content, technical signals, and authority are aligned with each target market.',
  },
  {
    question: 'Should I use a ccTLD, subdirectory, or subdomain?',
    answer: 'There is no universal answer. The right structure depends on your markets, resources, existing website, brand strategy, technical setup, and future expansion plans. We assess those factors before making a recommendation.',
  },
  {
    question: 'What is hreflang?',
    answer: 'Hreflang is a technical annotation that helps search engines understand which regional or language version of a page is intended for a particular audience. It is especially useful when a website has multiple localized versions of similar pages.',
  },
  {
    question: 'Is hreflang enough for international SEO?',
    answer: 'No. Hreflang is one part of international SEO. A strong strategy also requires appropriate architecture, localized content, technical SEO, keyword research, internal linking, authority, and market-level measurement.',
  },
  {
    question: 'Is translation enough for international SEO?',
    answer: 'No. Translation changes the language, but SEO localization also considers search intent, local terminology, cultural context, currency, units, user expectations, content structure, and market-specific competition.',
  },
  {
    question: 'Can you help a Bangladeshi business expand into the USA or UK?',
    answer: 'Yes. We can help with international architecture, market research, keyword mapping, content localization, technical implementation, and the wider SEO strategy needed for entering a new market.',
  },
  {
    question: 'Can you manage SEO for multiple countries at the same time?',
    answer: 'Yes. The scope depends on the number of markets, languages, pages, technical complexity, and content requirements. Each market can be tracked separately so important changes are not hidden inside one combined report.',
  },
  {
    question: 'Can international SEO help ecommerce businesses?',
    answer: 'Yes. International ecommerce SEO can cover country-specific product demand, category structures, product localization, currency, regional search intent, technical SEO, and international authority. The strategy should also account for product availability, shipping, and market-specific buying behavior.',
  },
  {
    question: 'Can you help with an international website migration?',
    answer: 'Yes. We can support migrations involving domain changes, country folders, language restructuring, platform migrations, and other architecture changes. Migration planning can include URL mapping, redirects, canonicals, hreflang, internal links, sitemaps, and post-launch monitoring.',
  },
  {
    question: 'How do you measure international SEO success?',
    answer: 'We measure performance by market rather than treating the entire website as one search market. Depending on the analytics setup, reporting can include rankings, impressions, clicks, traffic, conversions, leads, and revenue.',
  },
  {
    question: 'Do you guarantee international SEO rankings?',
    answer: 'No. SEO cannot responsibly guarantee a specific ranking position or ranking date. We focus on implementing the right technical, content, authority, and market strategy and improving it through actual performance data.',
  },
  {
    question: 'Do you work with businesses already operating internationally?',
    answer: 'Yes. Alongside businesses expanding for the first time, we work with established international clients across the US, UK, Australia, Canada, and UAE refining their existing multi-market structure, resolving hreflang conflicts, and improving regional search signals.',
  },
  {
    question: 'Do I need a separate website for each country?',
    answer: 'Not always. One website can serve multiple countries and languages using country domains, regional subfolders, language subfolders, or subdomains. Each option has trade-offs for authority, maintenance, and targeting. We review your markets, business model, and technical resources before recommending a structure instead of assuming a separate site is needed.',
  },
  {
    question: 'How long does international SEO take?',
    answer: 'Technical fixes and structure changes can be completed relatively quickly, but rankings, traffic, and business outcomes build over time and can vary by market. The timeline depends on the number of markets, website structure, technical condition, competition, authority, content localization needs, and implementation speed.',
  },
  {
    question: 'How do you handle duplicate content across countries?',
    answer: 'Similar regional pages are not automatically a problem, but pages with little meaningful regional value combined with inconsistent targeting signals can be. We review content similarity, search intent, canonicals, hreflang, internal links, and indexation, then differentiate, consolidate, improve, or restructure pages where appropriate.',
  },
  {
    question: 'How do I know which markets to target first?',
    answer: 'We research potential markets based on country-level search demand, commercial opportunity, competition, product or service relevance, localization requirements, and your expansion goals. The result is a market-priority roadmap rather than treating every possible country as an equal investment.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : completeFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Transparent answers regarding international SEO, market targeting, hreflang, timelines, and guarantees."
      faqs={resolvedFaqs}
    />
  )
}
