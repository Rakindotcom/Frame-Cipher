'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'Should I choose Flutter or React Native?',
    answer:
      'It depends on your application\'s requirements, existing technology, UI needs, integrations, team, and long-term roadmap. We compare both options before recommending the framework.',
  },
  {
    question: 'Will a cross-platform app feel as good as two separate native apps?',
    answer:
      'A well-designed cross-platform app can provide a strong experience on both platforms. Platform-specific features can also use native modules when shared implementation is not the right fit.',
  },
  {
    question: 'Is cross-platform actually cheaper than building native apps for both platforms?',
    answer:
      'It can reduce duplicated development work when large parts of the product can be shared. The final cost still depends on native features, backend requirements, integrations, design complexity, testing, and scope.',
  },
  {
    question: 'Can cross-platform apps use native device features?',
    answer:
      'Yes. Flutter and React Native applications can connect with native Android and iOS functionality when the product requires platform-specific APIs or device capabilities.',
  },
  {
    question: 'Do you handle submission to both Google Play and the App Store?',
    answer:
      'Yes. We support the release workflow for both platforms within the agreed project scope, including build preparation, testing, submission, and required technical changes.',
  },
  {
    question: 'Can you migrate an existing native app to Flutter or React Native?',
    answer:
      'Yes. We can review an existing native application and determine whether migration, partial modernization, or continued native development makes more sense.',
  },
  {
    question: 'Can you build an MVP for both Android and iOS?',
    answer:
      'Yes. Cross-platform development can be suitable for MVPs that need both platforms and have substantial shared functionality.',
  },
  {
    question: 'Do you work with clients outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh as well as international clients through a structured remote development process.',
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
