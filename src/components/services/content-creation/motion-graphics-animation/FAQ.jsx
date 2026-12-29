'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What is motion graphics and animation?',
    answer:
      'Motion graphics and animation use designed visual elements such as typography, shapes, illustrations, interfaces, characters, or 3D objects with movement, timing, and sound to communicate a message.',
  },
  {
    question: 'When should I choose animation instead of live-action video?',
    answer:
      'Animation is useful when the subject is abstract, digital, data-driven, process-based, or difficult to capture physically. Live-action is often better for real people, locations, products, demonstrations, and physical experiences. If you are unsure, we can help determine which format fits the project before production begins.',
  },
  {
    question: 'Do you provide both 2D and 3D animation?',
    answer:
      'Yes. The appropriate approach depends on the project. 2D is commonly used for explainers, typography, infographics, and character work. 3D is useful for product visualization, realistic environments, and projects that require depth or detailed camera movement.',
  },
  {
    question: 'Can you animate our existing logo?',
    answer:
      'Yes. An existing logo can usually be animated without redesigning it. If the supplied artwork is not suitable for clean animation, we can identify what needs to be adjusted before production.',
  },
  {
    question: 'Can you create animation for SaaS, apps, and software products?',
    answer:
      'Yes. We can create UI animation, app walkthroughs, feature demonstrations, software explainers, onboarding sequences, and product-focused motion graphics.',
  },
  {
    question: 'Can you create Bangla and English animation content?',
    answer:
      'Yes. Bangla, English, or bilingual scripting and on-screen text can be incorporated based on the audience and project requirements.',
  },
  {
    question: 'Can you create different versions for social media?',
    answer:
      'Yes. Additional versions can be prepared for formats such as 16:9, 1:1, and 9:16. Cutdowns and platform-specific adaptations can also be scoped when required.',
  },
  {
    question: 'Do you provide voice-over and sound design?',
    answer:
      'Voice-over coordination, music, sound effects, and final audio treatment can be included depending on the project scope.',
  },
  {
    question: 'Do you provide source files?',
    answer:
      'Source files can be included when agreed as part of the project scope. Third-party assets, fonts, music, plugins, and licensing may have separate ownership or usage conditions.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'Revision rounds depend on the project and package. The agreed number of revision rounds is defined before production begins so both sides understand the scope.',
  },
  {
    question: 'How long does a 30–60 second explainer take?',
    answer:
      'A standard explainer can take around two to four weeks, depending on the visual complexity, script readiness, approval speed, voice-over requirements, and number of versions.',
  },
  {
    question: 'Do you work with clients outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets, including clients targeting the USA, UK, Australia, Canada, and UAE.',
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
