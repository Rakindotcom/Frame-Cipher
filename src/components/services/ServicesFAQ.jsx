'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'
import { countriesServed } from '../../data/siteMetrics'

const faqs = [
  {
    question: 'Can I hire just one service instead of the full system?',
    answer:
      'Yes. Every service can be scoped and started alone, from a single SEO package to a one-off video shoot. The system simply gets stronger when strategy, production, technology, and campaigns share the same path.',
  },
  {
    question: 'Can I combine services into a custom package?',
    answer:
      'Yes. Most clients start with one Service Bundle, then add or swap services as their goals change. Tell us your goal and budget, and we can build a custom mix around it.',
  },
  {
    question: 'Do you work with clients outside Bangladesh?',
    answer:
      `Yes. Frame Cipher has worked with brands in ${countriesServed}+ countries, fully remote, through video calls, shared project boards, and async reporting.`,
  },
  {
    question: 'Will you keep helping after the project is live?',
    answer:
      'Yes. Every package includes defined handover, support, and next-step recommendations. Most clients continue with a retainer or a follow-up project once they see results.',
  },
  {
    question: 'Do you build both websites and custom software?',
    answer:
      'Yes. Website development covers marketing sites, e-commerce stores, and content platforms. Custom software covers CRMs, ERPs, inventory, POS, dashboards, and business automation.',
  },
  {
    question: 'How do I get a quotation or proposal?',
    answer:
      'Share your goals through the contact form or a quick call. We respond with a clear proposal: scope, package selection, timeline, and exact pricing, with no obligation.',
  },
]

export default function ServicesFAQ() {
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions"
      subtitle="Everything you need to know about scoping single services, custom bundles, and ongoing partnerships."
      faqs={faqs}
    />
  )
}
