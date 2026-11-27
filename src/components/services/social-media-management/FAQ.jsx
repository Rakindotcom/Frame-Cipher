'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { resolveFaqs } from '../../../lib/seo/faq'

const fallbackFaqs = [
  {
    question: 'How is social media management different from paid social advertising?',
    answer:
      'Social media management focuses on your organic presence, including strategy, content, publishing, community engagement, and reporting.\n\nPaid social advertising uses an advertising budget to reach selected audiences and support specific campaign objectives.\n\nThe two services can work together but serve different purposes.',
  },
  {
    question: 'Do you create original social media content?',
    answer:
      'Yes. Depending on your selected plan, we can create captions, graphics, carousels, short-form videos, Stories, promotional content, educational content, and other social assets.\n\nYou can also provide your own photography, video, or brand assets for us to manage and repurpose.',
  },
  {
    question: 'Which social media platforms should my business use?',
    answer:
      'There is no universal platform mix. We consider your audience, industry, business goals, content capabilities, and existing performance before recommending the platforms that make sense for your business.',
  },
  {
    question: 'How many posts do you create each month?',
    answer:
      'Content volume depends on your selected plan. The exact number of posts, videos, Stories, and other assets can be defined according to your platform mix and content requirements.',
  },
  {
    question: 'Do you manage comments and direct messages?',
    answer:
      'Yes. Community management can include comments, direct messages, mentions, basic customer questions, and spam moderation.\n\nQuestions requiring internal business information or approval are escalated to your team.',
  },
  {
    question: 'Do I need to provide photos and videos?',
    answer:
      'Not necessarily. Depending on your plan, Framecipher can create social graphics, content concepts, captions, and short-form content. If you have existing photography or video assets, we can also incorporate and repurpose them.',
  },
  {
    question: 'Do you provide Bangla and English social media content?',
    answer:
      'Yes. For Bangladesh-focused businesses, we can develop Bangla, English, or bilingual content where appropriate for the target audience and brand.',
  },
  {
    question: 'Do you serve businesses outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
  },
  {
    question: 'How quickly will I see social media growth?',
    answer:
      'Social media performance varies by platform, industry, audience, starting point, content quality, and consistency. Early engagement and performance signals can appear relatively quickly, but meaningful growth usually requires consistent management over time.\n\nWe do not guarantee a specific follower count, engagement rate, or viral result.',
  },
  {
    question: 'Can you manage social media for ecommerce businesses?',
    answer:
      'Yes. Ecommerce social management can include product-focused content, educational posts, promotional campaigns, customer engagement, product discovery content, and other content designed around the customer journey.',
  },
  {
    question: 'Do you provide paid social advertising too?',
    answer:
      'Yes. Paid social advertising is available as a separate service through Framecipher’s broader paid advertising offering.\n\nWe can also coordinate organic social content and paid campaigns when both are part of your marketing strategy.',
  },
]

export default function FAQ({ service }) {
  const [openIndex, setOpenIndex] = useState(null)
  const faqs =
    service?.faqs && service.faqs.length >= fallbackFaqs.length
      ? resolveFaqs(service, fallbackFaqs)
      : fallbackFaqs

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question || faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: (faq.answer || faq.a || '').replace(/\n+/g, ' '),
      },
    })),
  }

  return (
    <section id="faqs" className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      {/* Schema.org Injection (§12) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-7xl">
        {/* Strictly Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[0.96] tracking-[-0.03em] text-white">
            Frequently Asked Questions.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300 max-w-2xl mx-auto">
            Clear, direct answers about our social media management deliverables, platform coverage, content creation, community care, and commercial terms.
          </p>
        </div>

        {/* Centered Accordion Column */}
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const qText = faq.question || faq.q
            const aText = faq.answer || faq.a
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.14] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-heading text-lg sm:text-xl font-medium leading-snug tracking-tight text-white pr-4">
                    {qText}
                  </h3>
                  <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#18181B] p-2 text-zinc-400">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-purple-600" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-white/[0.08] px-6 pb-6 pt-4">
                    <p className="text-base font-normal leading-relaxed text-zinc-300 whitespace-pre-line">
                      {aText}
                    </p>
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
