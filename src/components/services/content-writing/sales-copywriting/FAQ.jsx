'use client'

import React from 'react'
import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const salesCopyFaqs = [
  {
    question: 'What is a Sales Copywriting Service?',
    answer:
      'A Sales Copywriting Service creates persuasive business copy designed to help a specific audience understand an offer and take a defined next step.\n\nDepending on the project, the copy can be used for sales pages, proposals, pitch decks, VSL scripts, sales collateral, and other direct-response materials.',
  },
  {
    question: 'How is Sales Copywriting different from Landing Page Copywriting?',
    answer:
      'Sales Copywriting focuses on the underlying persuasion argument.\n\nLanding Page Copywriting focuses specifically on writing copy for a landing-page format.\n\nThe two often work together because a landing page may need a strong sales argument within its page structure.',
  },
  {
    question: 'Do you write sales copy for B2B businesses?',
    answer:
      'Yes.\n\nB2B sales copy can support proposals, pitch decks, service pages, sales materials, enterprise offers, and other assets used during longer buying processes.',
  },
  {
    question: 'Do you write sales copy for ecommerce businesses?',
    answer:
      'Yes.\n\nWe can write sales pages, offer messaging, campaign copy, and other sales-focused materials for ecommerce businesses.\n\nFor large product catalogs, our Product Description Writing service is more appropriate when the primary requirement is SKU-level product content.',
  },
  {
    question: 'Can you write a sales page from scratch?',
    answer:
      'Yes.\n\nWe can handle the research, argument structure, headlines, body copy, proof integration, objection handling, offer messaging, and CTA copy within the agreed scope.',
  },
  {
    question: 'Can you rewrite an existing sales page?',
    answer:
      'Yes.\n\nWe can review the existing copy, identify messaging and persuasion weaknesses, and rewrite the page around a clearer sales argument.',
  },
  {
    question: 'Do you use copywriting formulas such as AIDA or PAS?',
    answer:
      'Frameworks can be useful during planning, but we do not force every project into a named formula.\n\nThe structure depends on the offer, audience, awareness level, proof, objections, and buying context.',
  },
  {
    question: 'Will you use urgency or scarcity?',
    answer:
      'Only when it reflects a genuine condition of the offer.\n\nWe do not create fake deadlines, false scarcity, or unsupported pressure tactics.',
  },
  {
    question: 'Can you write pitch decks and proposals?',
    answer:
      'Yes.\n\nWe can structure and write proposal and pitch-deck copy around the business problem, proposed solution, value, proof, differentiation, objections, and next step.',
  },
  {
    question: 'Can you write VSL scripts?',
    answer:
      'Yes.\n\nWe write VSL and sales scripts with spoken pacing, persuasion structure, CTA messaging, and visual notes where required.',
  },
  {
    question: 'Do you provide Sales Copywriting Service outside Bangladesh?',
    answer:
      'Yes.\n\nFramecipher works with businesses in Bangladesh as well as clients targeting the US, UK, Australia, and Canada.',
  },
  {
    question: 'How much does Sales Copywriting cost?',
    answer:
      'Our starting prices currently include:\n- Sales page / long-form copy: from ৳15,000\n- Proposal / pitch deck copy: from ৳12,000\n- VSL / sales script: from ৳10,000\n\nFinal pricing depends on the scope, research requirements, format, and complexity.',
  },
  {
    question: 'Can you guarantee more sales or conversions?',
    answer:
      'No specific sales or conversion outcome can responsibly be guaranteed through copywriting alone.\n\nWe focus on creating a clear, well-researched sales argument based on the information, proof, offer, and audience available.',
  },
  {
    question: 'What do you need from us before starting?',
    answer:
      'Usually: product or service information, target audience details, offer and pricing information, existing marketing materials, customer research (if available), testimonials or case studies, verified statistics or results, competitor information where relevant, desired CTA, and brand guidelines or existing messaging.\n\nThe more useful evidence we have, the more specific the sales argument can become.',
  },
]

export default function FAQ() {
  return (
    <UnifiedFAQSection
      id="faq"
      title="Frequently Asked Questions"
      faqs={salesCopyFaqs}
    />
  )
}
