'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is included in a branding service?',
    answer:
      'A branding project can include brand strategy, positioning, visual identity, logo integration or development, color, typography, imagery direction, brand voice, messaging, brand guidelines, and agreed brand applications. The exact scope depends on the selected project.',
  },
  {
    question: 'Is branding the same as logo design?',
    answer:
      'No. Logo design focuses on the visual mark. Branding establishes the broader strategic, visual, and verbal system around the business. A logo can be part of a branding project, but a logo alone does not define the entire brand.',
  },
  {
    question: 'Can you build a brand around our existing logo?',
    answer:
      'Yes. If your existing logo is still appropriate, we can develop the broader brand system around it — including color, typography, imagery, voice, messaging, graphic elements, and guidelines.',
  },
  {
    question: 'Do you design the logo as part of branding?',
    answer:
      'Yes, when included in the selected branding scope. If you already have a suitable logo, we can also build the identity system around it without redesigning the mark unnecessarily.',
  },
  {
    question: 'What is included in brand guidelines?',
    answer:
      'Depending on scope, guidelines can cover logo usage, color, typography, imagery, graphic elements, voice, messaging, correct usage, incorrect usage, and digital or print application guidance.',
  },
  {
    question: 'Why do businesses need brand guidelines?',
    answer:
      'Guidelines give your team and external collaborators a common reference. They reduce guesswork, protect consistency, and make future creative production easier.',
  },
  {
    question: 'Do brand guidelines include social media templates?',
    answer:
      "They can, if templates are included in the agreed scope. A guideline document establishes the rules; specific social media template design is usually scoped according to the business's content requirements.",
  },
  {
    question: 'Can you rebrand an existing business?',
    answer:
      'Yes. We can review the current identity, positioning, customer-facing materials, and competitive environment before recommending whether the business needs a refresh, repositioning, or broader rebrand.',
  },
  {
    question: 'What is the difference between a brand refresh and a rebrand?',
    answer:
      'A brand refresh usually updates selected parts of an existing identity while preserving more of its recognition. A rebrand can involve bigger changes to positioning, identity, messaging, and how the business presents itself.',
  },
  {
    question: 'Do you provide brand strategy before designing?',
    answer:
      'Yes. For projects requiring strategic work, discovery and positioning come before the visual identity system so the design direction has a business reason behind it.',
  },
  {
    question: 'Can branding include brand voice and messaging?',
    answer:
      'Yes. Brand voice and messaging can be developed alongside the visual identity so the business has consistent verbal and visual direction.',
  },
  {
    question: 'Do you provide editable source files?',
    answer:
      'Editable source files for applicable design assets can be included in the final handoff according to the agreed project scope.',
  },
  {
    question: 'Do you provide vector logo files?',
    answer:
      'Where logo development is included, agreed production-ready vector files can be provided as part of the final asset handoff.',
  },
  {
    question: 'Can you create branding for Bangladeshi businesses using both Bangla and English?',
    answer:
      'Yes. Where bilingual communication is relevant, the brand voice, typography, messaging, and application requirements can account for both Bangla and English.',
  },
  {
    question: 'Can you work with businesses outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets, including the US, UK, Australia, and Canada.',
  },
  {
    question: 'How much does branding cost in Bangladesh?',
    answer:
      "Branding costs depend on the scope. Framecipher's current starting reference is ৳40,000+ for a Brand Identity Starter and ৳70,000+ for a Full Brand Identity System, while rebranding and larger projects are quoted based on requirements.",
  },
  {
    question: 'How long does a branding project take?',
    answer:
      'A complete branding project generally takes around 4–6 weeks. Smaller projects may take less time, while complex rebrands and larger identity systems can require longer.',
  },
  {
    question: 'Can you help apply the brand after the branding project?',
    answer:
      'Yes. Depending on the requirement, Framecipher can continue applying the brand system through graphic design, content writing, video, motion graphics, and other creative services.',
  },
  {
    question: 'Does branding include trademark registration?',
    answer:
      'No. Branding can include creative differentiation and competitive review, but trademark availability, registration, and legal clearance should be handled with the appropriate legal or trademark professional.',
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
