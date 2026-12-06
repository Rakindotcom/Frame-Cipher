'use client'

import UnifiedFAQSection from '@/components/shared/UnifiedFAQSection'
import { countriesServed } from '../../../../data/siteMetrics'

const strategyFaqs = [
  {
    question: 'Do I need to hire you for execution if I just want a strategy?',
    answer:
      'No, strategy and consulting is available as a genuine standalone service. Some clients execute the roadmap independently with their own in-house dev and content teams; others choose to transition into execution with us afterward. Both are completely valid and supported outcomes.',
  },
  {
    question: "What's the difference between an SEO audit and SEO strategy consulting?",
    answer:
      'An audit diagnoses what is currently wrong with your website technically and contextually. Strategy consulting goes significantly further: it transforms those raw findings into a prioritized, resourced, and sequenced 30/60/90-day action plan calibrated around your specific business model and internal team capacity.',
  },
  {
    question: 'What is fractional SEO leadership, and who is it for?',
    answer:
      'It is ongoing, senior-level strategic guidance and oversight without the cost and overhead of a full-time executive hire. It is ideal for growing businesses that already have capable internal content and engineering teams but lack a veteran SEO director to set architectural priorities and maintain focus.',
  },
  {
    question: 'Can you train our internal team instead of doing the work for us?',
    answer:
      'Yes, team training and enablement is one of our core service offerings. We provide hands-on workshops, custom Standard Operating Procedures (SOPs), and workflow setups designed to build enduring internal capability rather than continuous agency dependency.',
  },
  {
    question: 'Do you provide strategy consulting for businesses outside Bangladesh?',
    answer:
      `Yes. Alongside Bangladeshi enterprises, we advise clients across the US, UK, Australia, Canada, and the UAE (spanning ${countriesServed}+ countries to date), adapting strategies to international competitive environments and regional search intent.`,
  },
  {
    question: 'How long does it typically take to see measurable ROI from an SEO strategy?',
    answer:
      'While technical foundational fixes and crawl efficiency improvements often yield indexation gains within 30 to 60 days, compounded organic revenue growth typically accelerates between months 3 and 6 as new authority signals and buyer-intent content clusters mature.',
  },
  {
    question: 'How often should our SEO roadmap be calibrated or updated?',
    answer:
      'A static roadmap quickly degrades as search algorithms and market competitors evolve. We recommend formal quarterly calibrations to evaluate keyword trajectory, algorithmic shifts, competitor movements, and your evolving commercial priorities.',
  },
  {
    question: 'Can you collaborate directly with our third-party web development agency or freelance writers?',
    answer:
      'Yes. Our strategy deliverables include explicit developer tickets, schema code snippets, and detailed content briefs that external agencies and contractors can execute directly without ambiguity or technical friction.',
  },
  {
    question: 'What tools, access, or data do you need from us before starting discovery?',
    answer:
      'We typically request read-only access to Google Search Console, Google Analytics 4, and your historical organic campaign data. If internal security limits access, we conduct external diagnostic crawling, competitor gap analysis, and reverse-engineer SERP data.',
  },
  {
    question: 'How do you prioritize tasks when our engineering backlog is already overwhelmed?',
    answer:
      'We use an empirical Impact vs. Feasibility matrix (RICE framework). We sequence high-impact, low-engineering "quick wins" first (such as critical metadata, canonical fixes, and internal linking) before proposing larger architectural refactors.',
  },
  {
    question: 'Do you assist in vetting or hiring full-time in-house SEO talent?',
    answer:
      'Yes. Under our Fractional Advisory and Team Enablement scopes, we help define job specifications, design technical screening assessments, and sit in on candidate interviews to help you hire proven in-house SEO specialists.',
  },
  {
    question: 'What happens if our internal team gets stuck during roadmap implementation?',
    answer:
      'Every strategy engagement includes follow-up Q&A support. Under our Fractional Advisory, your team has continuous asynchronous communication channels (Slack/Email) and regular check-in calls to resolve technical roadblocks in real time.',
  },
]

export default function FAQ({ service }) {
  const resolvedFaqs = service?.faqs?.length ? service.faqs : strategyFaqs
  return (
    <UnifiedFAQSection
      title="Frequently Asked Questions."
      subtitle="Clear, transparent answers about standalone strategy roadmaps, fractional leadership, internal team enablement, implementation timelines, and regional market coverage."
      faqs={resolvedFaqs}
    />
  )
}
