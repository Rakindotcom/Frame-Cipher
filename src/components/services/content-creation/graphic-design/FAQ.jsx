'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is included in your graphic design service?',
    answer:
      'Our graphic design service covers presentations, pitch decks, company profiles, brochures, catalogues, corporate publications, print collateral, packaging, digital advertising creatives, sales materials, internal communication assets, infographics, and supporting visual assets.',
  },
  {
    question: 'Can you work with our existing brand guidelines?',
    answer:
      'Yes. You can provide your existing brand guidelines, logo files, fonts, colors, image guidelines, templates, and other approved brand assets. We use these materials as the foundation for the new design.',
  },
  {
    question: 'Can you design a company profile from our existing content?',
    answer:
      'Yes. We can structure approved company information into a professional company profile and develop the visual layout around the required sections. Substantial copywriting or content development can be handled separately when required.',
  },
  {
    question: 'Can you redesign an existing pitch deck?',
    answer:
      'Yes. We can redesign an existing presentation while keeping the approved information, or develop a new visual system around the supplied content.',
  },
  {
    question: 'Do you design investor pitch decks?',
    answer:
      'Yes. We can design investor and startup pitch decks using approved information such as product details, market information, business model, competitive information, financial data, team information, and other relevant sections. We do not create or verify business claims on behalf of the client.',
  },
  {
    question: 'Can you design brochures and catalogues for print?',
    answer:
      "Yes. We design multi-page brochures, product catalogues, service catalogues, corporate publications, and other print documents. Final artwork can be prepared according to the printer's supplied specifications.",
  },
  {
    question: 'Can you design packaging from a dieline?',
    answer:
      'Yes. We can build packaging artwork around supplied dimensions and dielines. Multiple product variants can also be developed within a consistent visual system.',
  },
  {
    question: 'Do you provide print-ready files?',
    answer:
      'Yes. When print production is included in the project scope, we prepare final artwork according to the agreed production specifications.',
  },
  {
    question: 'Do you provide editable source files?',
    answer:
      'Editable source files can be included when agreed in the project scope. The exact working format depends on the type of design and the production workflow.',
  },
  {
    question: 'Can you provide both print and digital versions?',
    answer:
      'Yes. We can prepare separate print-ready and digital versions when both are required. Each version is adapted to its intended technical environment.',
  },
  {
    question: 'Can you create infographics and data visualizations?',
    answer:
      'Yes. We design infographics, process diagrams, comparison graphics, timelines, data visualizations, statistics graphics, and other information-focused visual assets.',
  },
  {
    question: 'Do you offer ongoing graphic design support?',
    answer:
      'Yes. Businesses with recurring design requirements can use a monthly design retainer based on an agreed scope and workflow.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'Revision rounds depend on the selected project scope. The number of included revisions is confirmed before production begins.',
  },
  {
    question: 'Can you handle urgent graphic design projects?',
    answer:
      'Rush projects may be possible depending on our production schedule, project complexity, and the availability of complete content and brand assets. Urgent requirements should be discussed before the project is confirmed.',
  },
  {
    question: 'How much does graphic design cost in Bangladesh?',
    answer:
      'Our graphic design projects currently start from around ৳5,000 for a single design piece. Pitch decks, company profiles, print collateral, packaging, catalogues, and ongoing design support are priced according to their specific scope.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : defaultFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      faqs={resolvedFaqs}
    />
  )
}
