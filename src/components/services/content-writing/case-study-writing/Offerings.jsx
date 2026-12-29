'use client'

import React from 'react'
import {
  Check,
  Mic,
  Compass,
  FileText,
  BarChart3,
  MessageSquareQuote,
  Layers,
} from 'lucide-react'

const offerings = [
  {
    num: '01',
    icon: Mic,
    title: 'Client Interviews & Research',
    intro:
      'The strongest details often come from a real conversation. We structure interviews to uncover information that generic questionnaires often miss.',
    lead: 'What we cover:',
    items: [
      'Customer interview preparation',
      'Client interview coordination',
      'Internal team interviews',
      'Project and campaign research',
      'Existing document and material review',
      'Data and result collection',
      'Timeline and milestone research',
      'Quote identification and selection',
    ],
    closing:
      'The goal is to understand what actually happened, not reconstruct the project from marketing language.',
  },
  {
    num: '02',
    icon: Compass,
    title: 'Case Study Strategy & Story Selection',
    intro:
      'Not every successful project makes a strong case study. We help identify stories that have a clear result, a relevant customer problem, and enough detail to support a credible narrative.',
    lead: 'We can evaluate potential stories based on:',
    items: [
      'Relevance to your target market',
      'Strength of the customer outcome',
      'Availability of measurable evidence',
      'Customer willingness to participate',
      'Strategic importance of the account',
      'Common buyer objections',
      'Industry or use-case relevance',
      'Potential for future content repurposing',
    ],
    closing:
      'This helps you build case studies that support your sales priorities rather than simply documenting whichever project finished most recently.',
  },
  {
    num: '03',
    icon: FileText,
    title: 'Problem, Solution & Process Narrative',
    intro: 'We turn research into a structured story that readers can follow.',
    lead: 'The narrative typically covers:',
    items: [
      'The challenge: What problem was the customer facing?',
      'The context: Why did the problem matter?',
      'The approach: What solution or service was selected?',
      'The process: What actually happened during the engagement?',
      'The result: What changed, and how was that change measured?',
    ],
    closing:
      'The process matters because a result without context can be difficult for a skeptical reader to evaluate.',
  },
  {
    num: '04',
    icon: BarChart3,
    title: 'Results, Metrics & Proof',
    intro: 'Specific evidence gives the story weight.',
    lead: 'Depending on the project, relevant metrics may include:',
    items: [
      'Revenue growth',
      'Lead generation',
      'Conversion rate',
      'Cost reduction',
      'Time savings',
      'Traffic growth',
      'Customer acquisition',
      'Retention',
      'Operational efficiency',
      'Productivity',
      'Sales performance',
      'Project completion improvements',
      'Other measurable business outcomes',
    ],
    closing:
      'We present available results with appropriate context rather than forcing every project into the same metric structure.',
  },
  {
    num: '05',
    icon: MessageSquareQuote,
    title: 'Customer Quotes & Approval Coordination',
    intro:
      'A customer quote can add a perspective that company-written copy cannot replicate. We help identify useful quotes from interviews or approved customer feedback and integrate them naturally into the narrative.',
    lead: 'We also coordinate the review process so the customer can verify:',
    items: [
      'Their statements',
      'Company information',
      'Results and metrics',
      'Project details',
      'Approved terminology',
      'Publication permissions',
    ],
    closing:
      "Nothing should be presented as a customer's statement or result without appropriate confirmation.",
  },
  {
    num: '06',
    icon: Layers,
    title: 'Multi-Format Case Study Content',
    intro:
      'The research behind one customer story can support several marketing assets.',
    lead: 'Depending on your requirements, we can adapt the core story into:',
    items: [
      'Full-length case study',
      'Short case study summary',
      'Sales one-pager',
      'Proposal content',
      'Presentation copy',
      'Website proof sections',
      'Social media content',
      'Email or newsletter content',
      'Customer quote extracts',
    ],
    closing:
      'This allows your original interview and research effort to continue creating value beyond a single published page.',
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Case Study Writing Service Includes
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A credible case study starts with research. Writing comes after we understand
            the customer, the problem, the work performed, and the outcome.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.intro}
                </p>

                <div className="mt-5 border-t border-white/[0.06] pt-5 flex-1">
                  <p className="text-xs font-medium text-white mb-3">
                    {item.lead}
                  </p>
                  <ul className="space-y-2">
                    {item.items.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.closing}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
