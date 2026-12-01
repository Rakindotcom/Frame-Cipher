'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const fallbackFaqs = [
  {
    q: 'What is a Sales Copywriting Service?',
    a: 'A Sales Copywriting Service creates persuasive business copy designed to help a specific audience understand an offer and take a defined next step. Depending on the project, the copy can be used for sales pages, proposals, pitch decks, VSL scripts, sales collateral, and other direct-response materials.',
  },
  {
    q: 'How is Sales Copywriting different from Landing Page Copywriting?',
    a: 'Sales Copywriting focuses on the underlying persuasion argument. Landing Page Copywriting focuses specifically on writing copy for a landing-page format. The two often work together because a landing page may need a strong sales argument within its page structure.',
  },
  {
    q: 'Do you write sales copy for B2B businesses?',
    a: 'Yes. B2B sales copy can support proposals, pitch decks, service pages, sales materials, enterprise offers, and other assets used during longer buying processes.',
  },
  {
    q: 'Do you write sales copy for ecommerce businesses?',
    a: 'Yes. We can write sales pages, offer messaging, campaign copy, and other sales-focused materials for ecommerce businesses. For large product catalogs, our Product Description Writing service is more appropriate when the primary requirement is SKU-level product content.',
  },
  {
    q: 'Can you write a sales page from scratch?',
    a: 'Yes. We can handle the research, argument structure, headlines, body copy, proof integration, objection handling, offer messaging, and CTA copy within the agreed scope.',
  },
  {
    q: 'Can you rewrite an existing sales page?',
    a: 'Yes. We can review the existing copy, identify messaging and persuasion weaknesses, and rewrite the page around a clearer sales argument.',
  },
  {
    q: 'Do you use copywriting formulas such as AIDA or PAS?',
    a: 'Frameworks can be useful during planning, but we do not force every project into a named formula. The structure depends on the offer, audience, awareness level, proof, objections, and buying context.',
  },
  {
    q: 'Will you use urgency or scarcity?',
    a: 'Only when it reflects a genuine condition of the offer. We do not create fake deadlines, false scarcity, or unsupported pressure tactics.',
  },
  {
    q: 'Can you write pitch decks and proposals?',
    a: 'Yes. We can structure and write proposal and pitch-deck copy around the business problem, proposed solution, value, proof, differentiation, objections, and next step.',
  },
  {
    q: 'Can you write VSL scripts?',
    a: 'Yes. We write VSL and sales scripts with spoken pacing, persuasion structure, CTA messaging, and visual notes where required.',
  },
  {
    q: 'Do you provide Sales Copywriting Service outside Bangladesh?',
    a: 'Yes. Framecipher works with businesses in Bangladesh as well as clients targeting the US, UK, Australia, and Canada.',
  },
  {
    q: 'How much does Sales Copywriting cost?',
    a: 'Our starting prices currently include:',
    list: [
      'Sales page / long-form copy: from ৳15,000',
      'Proposal/pitch deck copy: from ৳12,000',
      'VSL / sales script: from ৳10,000',
    ],
    tail: 'Final pricing depends on the scope, research requirements, format, and complexity.',
  },
  {
    q: 'Can you guarantee more sales or conversions?',
    a: 'No specific sales or conversion outcome can responsibly be guaranteed through copywriting alone. We focus on creating a clear, well-researched sales argument based on the information, proof, offer, and audience available.',
  },
  {
    q: 'What do you need from us before starting?',
    a: 'The more useful evidence we have, the more specific the sales argument can become. Usually that means:',
    list: [
      'Product or service information',
      'Target audience details',
      'Offer and pricing information',
      'Existing marketing materials',
      'Customer research, if available',
      'Testimonials or case studies',
      'Verified statistics or results',
      'Competitor information, where relevant',
      'Desired CTA',
      'Brand guidelines or existing messaging',
    ],
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : fallbackFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
