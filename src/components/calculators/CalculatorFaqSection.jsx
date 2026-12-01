'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

export default function CalculatorFaqSection({ faqs, title = 'Frequently Asked Questions & Methodologies' }) {
  return (
    <UnifiedFAQSection
      id="faqs"
      title={title}
      subtitle="Common algorithmic questions, unit economic rules, and media planning guidelines."
      faqs={faqs}
    />
  )
}
