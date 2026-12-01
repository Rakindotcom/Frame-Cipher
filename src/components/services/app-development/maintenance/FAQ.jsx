'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

const defaultFaqs = [
  {
    question: 'What does app maintenance and support include?',
    answer:
      'App maintenance can include bug fixes, OS and SDK updates, security maintenance, performance monitoring, backend and API support, integration maintenance, release support, and minor improvements. The exact scope depends on your application and selected maintenance plan.',
  },
  {
    question: 'Do you provide monthly app maintenance plans?',
    answer:
      'Yes. We offer monthly maintenance plans designed for different application sizes and support requirements. Plans currently start at ৳15,000 per month, with higher tiers for applications requiring broader support.',
  },
  {
    question: 'Can you maintain an app built by another developer?',
    answer:
      'Yes. We can take over an existing application after reviewing its codebase, dependencies, infrastructure, integrations, and current technical condition. The assessment helps establish a maintenance baseline before ongoing support begins.',
  },
  {
    question: 'Do you maintain both Android and iOS apps?',
    answer:
      "Yes. We support Android and iOS applications, with maintenance requirements determined by the application's architecture, codebase, dependencies, and integrations.",
  },
  {
    question: 'Do you maintain Flutter and React Native apps?',
    answer:
      "We can support cross-platform applications based on the project's technology, codebase condition, dependencies, and maintenance requirements. The initial assessment determines the appropriate maintenance scope.",
  },
  {
    question: 'Can you handle OS and SDK updates?',
    answer:
      'Yes. OS and SDK compatibility is an essential part of mobile application maintenance. We help identify necessary updates and address deprecations, permission changes, and framework adjustments.',
  },
  {
    question: 'How do you monitor app crashes and performance?',
    answer:
      'Depending on the application, we use monitoring tools such as Sentry, Firebase Crashlytics, Datadog, and cloud logging services to identify crashes, exceptions, latency issues, and infrastructure problems.',
  },
  {
    question: 'What response time can we expect for critical bugs?',
    answer:
      'Critical issues receive higher priority based on the agreed maintenance plan and SLA terms. Response times and escalation workflows are established before ongoing maintenance begins.',
  },
  {
    question: 'Do you maintain backend systems and APIs as well?',
    answer:
      'Yes. Many applications require backend, database, API, and cloud infrastructure support to remain reliable. We can include backend maintenance within the support plan.',
  },
  {
    question: 'How long does it take to start maintaining an existing app?',
    answer:
      "The onboarding period depends on the application's size, codebase condition, access requirements, and assessment scope. We first review the application and require access before beginning ongoing maintenance.",
  },
  {
    question: 'Can you add new features during maintenance?',
    answer:
      "Yes. Minor feature enhancements can be included within suitable maintenance plans. Larger features may require a separate development scope when they exceed the plan's included capacity.",
  },
  {
    question: 'How much does app maintenance cost?',
    answer:
      "Our current plans start at ৳15,000/month. Standard maintenance is ৳30,000/month, Growth maintenance is ৳50,000/month, and Enterprise maintenance is custom-priced. The final cost depends on the application's platform, complexity, integrations, maintenance workload, and support requirements.",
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
