'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'How much does iOS app development cost in Bangladesh?',
    answer:
      'The cost depends on features, design complexity, backend requirements, integrations, supported devices, and project scope. Our current project ranges start from around ৳320,000 for a simple iOS app or MVP.',
  },
  {
    question: 'How long does it take to build an iOS app?',
    answer:
      'A simple MVP may take around 6–8 weeks. Standard applications can take 10–14 weeks, while advanced applications can require 14–20 weeks or more.',
  },
  {
    question: 'Should I build native iOS or use cross-platform development?',
    answer:
      'Native iOS development makes sense when your product needs deeper Apple platform integration, platform-specific behavior, or a dedicated iOS experience. Cross-platform development may be suitable when you need Android and iOS from a shared codebase. The right choice depends on your product requirements.',
  },
  {
    question: 'Do you develop apps for both iPhone and iPad?',
    answer:
      'Yes. We can design and develop applications for iPhone, iPad, or both based on the project scope.',
  },
  {
    question: 'Can you help with App Store approval?',
    answer:
      'Yes. We can support the technical preparation, TestFlight workflow, App Store Connect setup, production build, submission, and required development changes within the agreed scope.',
  },
  {
    question: 'Can you work with an existing iOS app?',
    answer:
      'Yes. We can review an existing iOS application for modernization, bug fixing, performance improvements, feature development, dependency updates, or migration work.',
  },
  {
    question: 'Can you integrate Apple Pay, Sign in with Apple, or other Apple features?',
    answer:
      'Yes. Supported Apple services and device capabilities can be integrated based on your application\'s requirements, eligibility, and technical scope.',
  },
  {
    question: 'Can you build an iOS app for a business outside Bangladesh?',
    answer:
      'Yes. Framecipher works with businesses in Bangladesh and international markets through a remote, structured development process.',
  },
  {
    question: 'How long does an App Store review actually take?',
    answer:
      'Apple\'s review typically takes between 24 and 48 hours for standard submissions, though initial releases or apps with complex integrations can take slightly longer. We build review buffers into project planning and prepare submissions strictly against Apple Review Guidelines to avoid avoidable revision cycles.',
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
