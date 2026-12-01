'use client'

import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import PosterButton from '../home/PosterButton'

export default function UnifiedFAQSection({
  id = 'faq',
  title = 'Frequently Asked Questions',
  subtitle = '',
  faqs = [],
  includeSchema = true,
  ctaText = '',
  ctaHref = '/contact',
}) {
  const [openIndex, setOpenIndex] = useState(null)

  const normalizedFaqs = faqs
    .map((item) => ({
      question: item.question || item.q || '',
      answer: item.answer || item.a || '',
    }))
    .filter((item) => item.question && item.answer)

  if (normalizedFaqs.length === 0) return null

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: normalizedFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <section
      id={id}
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-24"
    >
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="mx-auto max-w-4xl">
        {/* Centered Solid-White H2 Header (Zero Kickers) */}
        <div className="mb-12 sm:mb-14 mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              {subtitle}
            </p>
          )}
        </div>

        {/* Canonical Centered Architectural Accordion */}
        <div className="space-y-3.5">
          {normalizedFaqs.map((faq, index) => {
            const isOpen = openIndex === index
            const num = String(index + 1).padStart(2, '0')
            const panelId = `${id}-panel-${index}`

            return (
              <div
                key={`${faq.question}-${index}`}
                className={`relative overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-purple-600/40 bg-[#151518]'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 sm:p-6 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-inset touch-manipulation"
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                    <span className="font-mono text-xs sm:text-sm text-purple-600 tabular-nums tracking-wider whitespace-nowrap shrink-0 pt-0.5 sm:pt-0">
                      {num}
                    </span>
                    <h3 className="font-heading text-base sm:text-lg font-medium leading-snug tracking-tight text-white">
                      {faq.question}
                    </h3>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? 'border-purple-600/50 bg-purple-600/15 text-purple-600 rotate-45'
                        : 'border-white/[0.1] bg-white/[0.04] text-zinc-300'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="border-t border-white/[0.06] bg-[#0D0D10] px-5 pb-6 pt-4 sm:px-6 sm:pb-6 sm:pl-[3.75rem]"
                  >
                    <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {ctaText && (
          <div className="mt-10 flex justify-center">
            <PosterButton href={ctaHref} variant="outline" className="whitespace-nowrap">
              {ctaText}
            </PosterButton>
          </div>
        )}
      </div>
    </section>
  )
}
