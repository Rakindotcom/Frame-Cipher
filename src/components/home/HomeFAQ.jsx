'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'
import { countriesServed } from '../../data/siteMetrics'

const faqs = [
  {
    question: 'How does Frame Cipher charge for its work?',
    answer:
      'By scope. Single projects like website builds or SEO audits are quoted per project. Ongoing work like social media management or paid ads runs on a monthly retainer, so you always know exactly what you are paying for each month.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      `Yes. Frame Cipher has worked with brands in ${countriesServed}+ countries, fully remote, through video calls, shared project boards, and async reporting.`,
  },
  {
    question: 'How long before we see results?',
    answer:
      'It depends on the service. Paid ads and social content usually show early signals within the first month. SEO and organic growth compound over 3 to 6 months, depending on the market and the starting condition of the website.',
  },
  {
    question: 'Do you require a long-term contract?',
    answer:
      'No. Ongoing work runs on rolling monthly retainers with no lock-in. You stay because the system is producing, not because a contract forces you to.',
  },
  {
    question: 'Who owns the accounts, websites, and content you produce?',
    answer:
      'The client. Frame Cipher builds and manages the assets, but the ad account, domain, source code, and content ownership always stay with the client.',
  },
]

export default function HomeFAQ() {
  return (
    <UnifiedFAQSection
      title="Before you ask"
      subtitle="The short answers to the questions we hear most before any engagement starts."
      faqs={faqs}
    />
  )
}
