'use client'

import React from 'react'
import {
  Search,
  Users,
  Mic,
  CalendarDays,
  PenTool,
  Send,
  LineChart,
  Check,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Account & Business Audit',
    body: 'We begin by reviewing your existing LinkedIn presence and understanding your business.',
    listLabel: 'The audit can cover:',
    bullets: [
      'Company Page',
      'Executive profiles',
      'Profile positioning',
      'Page information',
      'Existing content',
      'Content performance',
      'Audience',
      'Competitors',
      'Engagement',
      'Visual identity',
      'Business objectives',
      'Content gaps',
      'Existing assets',
    ],
    closing: 'We then identify the most important priorities for your LinkedIn management program.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Audience, ICP & Competitor Research',
    body: 'We research your ideal customer profile and the professional audiences you want to reach.',
    listLabel: 'This can include:',
    bullets: [
      'ICP research',
      'Audience research',
      'Industry research',
      'Competitor analysis',
      'Competitor content patterns',
      'Customer questions',
      'Buyer concerns',
      'Industry conversations',
      'Content gaps',
      'Market opportunities',
    ],
    closing: 'This research informs both company and executive content.',
  },
  {
    number: '03',
    icon: Mic,
    title: 'Positioning & Voice Development',
    body: 'Before writing executive content, we need to understand the person behind the profile.',
    listLabel: 'We establish:',
    bullets: [
      'Executive positioning',
      'Brand positioning',
      'Content pillars',
      'Tone of voice',
      'Writing style',
      'Preferred terminology',
      'Areas of expertise',
      'Topics to avoid',
      'Personal stories',
      'Professional experiences',
      'Opinions and perspectives',
      'Approval requirements',
    ],
    closing:
      "For ghostwriting, we can use interviews, questionnaires, existing content, voice references, and direct feedback to develop a stronger understanding of the executive's communication style.",
  },
  {
    number: '04',
    icon: CalendarDays,
    title: 'Content Strategy & Calendar',
    body: 'We develop a structured LinkedIn content calendar based on your objectives and audience.',
    listLabel: 'The plan can include:',
    bullets: [
      'Company Page content',
      'Executive content',
      'Thought leadership',
      'Industry insights',
      'Educational posts',
      'Case studies',
      'Carousels',
      'Documents',
      'Employer-brand content',
      'Product or service education',
      'Events',
      'Newsletters',
      'Campaign content',
      'Calls to action',
      'Publishing cadence',
    ],
    closing:
      'The content mix is adjusted based on your business, industry, sales cycle, audience, and performance data.',
  },
  {
    number: '05',
    icon: PenTool,
    title: 'Content Creation & Approval',
    body: 'Our team develops the agreed content for your company page and executive profiles.',
    listLabel: 'Depending on scope, this can include:',
    bullets: [
      'LinkedIn posts',
      'Executive ghostwriting',
      'Carousels',
      'Document posts',
      'Captions',
      'Hooks',
      'Thought leadership',
      'Case-study content',
      'Company updates',
      'Visual content',
      'Newsletter content',
      'Event content',
    ],
    closing: 'Content goes through an agreed review and approval process before publishing.',
  },
  {
    number: '06',
    icon: Send,
    title: 'Publishing & Engagement',
    body: 'Approved content is scheduled or published according to the agreed calendar.',
    listLabel: 'Our team can also manage the agreed engagement activities, including:',
    bullets: [
      'Comment monitoring',
      'Page responses',
      'Strategic commenting',
      'Community interaction',
      'Executive engagement guidance',
      'Conversation monitoring',
      'Inquiry escalation',
    ],
    closing:
      'For executives, personal participation can remain with the executive whenever a conversation requires their direct expertise or relationship.',
  },
  {
    number: '07',
    icon: LineChart,
    title: 'Reporting & Optimization',
    body: 'We review performance regularly and use the findings to improve future content.',
    listLabel: 'Reporting can identify:',
    bullets: [
      'Strong-performing topics',
      'Strong-performing formats',
      'Audience response',
      'Executive content performance',
      'Company Page performance',
      'Follower trends',
      'Profile activity',
      'Engagement quality',
      'Website activity',
      'Business-relevant actions',
    ],
    closing: 'The next content cycle is then refined using those insights.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Our LinkedIn Management Process Works
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our process connects research, positioning, content creation, publishing, engagement, reporting, and ongoing optimization.
          </p>
        </div>

        {/* 7-Step Modality B Process Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      Phase {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.body}
                  </p>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <p className="mb-3 font-mono text-xs text-zinc-400">{step.listLabel}</p>
                    <ul className="space-y-2">
                      {step.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {step.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {step.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
