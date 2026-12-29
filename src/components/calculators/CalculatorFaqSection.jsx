'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'

export default function CalculatorFaqSection({
  faqs,
  title = 'Frequently Asked Questions & Methodologies',
  subtitle = 'Clear answers on ROAS, Break-Even CPA, gross margin, retention, and how our formulas work.',
  includeSchema = false,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
      <UnifiedFAQSection
        id="faqs"
        title={title}
        subtitle={subtitle}
        faqs={faqs}
        includeSchema={includeSchema}
      />
    </div>
  )
}
