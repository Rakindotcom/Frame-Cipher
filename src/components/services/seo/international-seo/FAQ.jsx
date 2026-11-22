'use client'

import React, { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { resolveFaqs } from '../../../../lib/seo/faq'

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
  // Always ensure all complete FAQs are included, falling back to completeFaqs
  const serviceFaqs = resolveFaqs(service, completeFaqs)
  const faqs = serviceFaqs && serviceFaqs.length >= completeFaqs.length ? serviceFaqs : completeFaqs
  const [openIndices, setOpenIndices] = useState([0])

  const toggleFaq = (idx) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  return (
    <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-4xl">
        {/* Schema.org FAQPage JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer,
                },
              })),
            }),
          }}
        />

        {/* Strictly Centered Header Block */}
        <div className="mb-14 text-center max-w-2xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-purple-600 font-semibold">
            Direct Answers // Global FAQ
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Frequently Asked Questions.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            Transparent answers regarding international SEO, market targeting, hreflang, timelines, and guarantees.
          </p>
        </div>

        {/* 17 FAQs Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndices.includes(index)
            return (
              <div
                key={index}
                className="group rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors hover:border-white/[0.14] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-6 sm:p-7 text-left transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.04] text-purple-400 border border-white/[0.06] shrink-0 text-xs font-mono font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-heading text-base sm:text-lg font-medium text-white">
                      {faq.question}
                    </h3>
                  </div>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-zinc-400 shrink-0 group-hover:border-purple-500/40 group-hover:text-purple-400 transition-colors">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0 border-t border-white/[0.06] text-sm text-zinc-300 leading-relaxed">
                    <p className="mt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
