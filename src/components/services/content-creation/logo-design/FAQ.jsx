'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is included in your Logo Design Service?',
    answer:
      'Depending on the selected scope, the service can include discovery, competitive review, multiple concept directions, refinement, primary and secondary logo versions, color variations, vector files, digital exports, and basic usage guidance.',
  },
  {
    question: 'How many logo concepts do I receive?',
    answer:
      'The number of initial concepts depends on the selected package. Our standard new-logo scope is based on three distinct creative directions rather than multiple minor variations of the same idea.',
  },
  {
    question: 'Can you redesign our existing logo?',
    answer:
      'Yes. We can refresh or redesign an existing logo depending on what needs to change and how much existing recognition should be preserved.',
  },
  {
    question: 'What is the difference between a logo refresh and redesign?',
    answer:
      'A refresh improves an existing mark while preserving more of its recognizable identity. A redesign makes more substantial changes when the existing logo no longer fits the business or its current positioning.',
  },
  {
    question: 'What logo types do you design?',
    answer:
      'We can develop wordmarks, lettermarks, symbol marks, combination marks, monograms, emblem-style logos, and responsive or icon versions depending on the project.',
  },
  {
    question: 'Will I receive vector source files?',
    answer:
      'Yes, vector source files can be included according to the agreed project scope. Common formats can include AI, SVG, EPS, and PDF.',
  },
  {
    question: 'Do you provide black-and-white or reversed logo versions?',
    answer:
      'Yes. Where relevant, we prepare monochrome and reversed versions so the logo can work across different backgrounds and production requirements.',
  },
  {
    question: 'Can you create a favicon or app icon?',
    answer:
      'Yes. We can prepare an appropriate icon or simplified logo version for favicons, apps, social profiles, and other small digital applications.',
  },
  {
    question: 'Can you create a logo that works in both Bangla and English?',
    answer:
      'Yes. Bilingual or Bangla-English logo requirements can be considered during the typography and composition stage.',
  },
  {
    question: 'Do you provide brand guidelines with the logo?',
    answer:
      'Basic logo usage guidance can be included depending on the selected package. More extensive brand guidelines are generally handled as part of a broader branding project.',
  },
  {
    question: 'Do you provide copyright or ownership transfer?',
    answer:
      'Ownership and usage rights are handled according to the project agreement. Any specific copyright transfer requirements should be confirmed before the project begins.',
  },
  {
    question: 'Do you check whether a logo is available for trademark registration?',
    answer:
      'Logo design does not include legal trademark clearance. If trademark registration is planned, the final design should be checked through the appropriate trademark authority or legal professional.',
  },
  {
    question: 'Can you work with businesses outside Bangladesh?',
    answer:
      'Yes. Our design workflow can support businesses in Bangladesh as well as international clients through remote collaboration.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'Revision rounds depend on the selected project scope. The included revision count is confirmed in the quotation before production begins.',
  },
  {
    question: 'How much does logo design cost in Bangladesh?',
    answer:
      'Our current starting prices are based on the scope listed above (starting from ৳15,000+ for logo redesign/refresh and ৳20,000+ for new logo design). A simple logo project, redesign, or larger logo system can have different pricing depending on concepts, variations, applications, and deliverables.',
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
