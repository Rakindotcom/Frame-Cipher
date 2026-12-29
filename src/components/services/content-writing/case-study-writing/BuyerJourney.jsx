'use client'

import React from 'react'
import { Check, Eye, HelpCircle, MessageSquare, CheckCircle2 } from 'lucide-react'

const stages = [
  {
    num: '01',
    icon: Eye,
    title: 'Building Awareness With Relevant Proof',
    description:
      "A prospect may recognize the customer's problem before they understand your solution. A relevant case study gives them a real-world example they can relate to.",
  },
  {
    num: '02',
    icon: HelpCircle,
    title: 'Addressing Objections During Evaluation',
    description: 'Prospects may wonder:',
    items: [
      'Has this worked for a business like mine?',
      'Can the solution handle this type of problem?',
      'What does implementation actually involve?',
      'How long did it take?',
      'What kind of result is realistic?',
      'What challenges appeared along the way?',
    ],
    closing:
      'A detailed customer story can provide useful evidence for those conversations.',
  },
  {
    num: '03',
    icon: MessageSquare,
    title: 'Supporting Sales Conversations',
    description:
      'Sales teams can use case studies to demonstrate relevant experience instead of making unsupported claims. The right story can become a practical asset for proposals, discovery calls, follow-ups, presentations, and decision-stage conversations.',
  },
  {
    num: '04',
    icon: CheckCircle2,
    title: 'Reinforcing the Final Buying Decision',
    description:
      'When prospects are comparing options, real customer outcomes can help them understand what working with your company may actually look like. The strongest case study is therefore not simply a marketing story. It is a piece of evidence that supports the buying decision.',
  },
]

export default function BuyerJourney() {
  return (
    <section
      id="buyer-journey"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How Case Studies Support the Buyer Journey
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            A case study becomes more valuable when it answers the questions prospects
            actually have.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {stages.map((stage) => {
            const Icon = stage.icon
            return (
              <article
                key={stage.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    Stage {stage.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {stage.description}
                </p>

                {stage.items && (
                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {stage.items.map((q) => (
                      <li
                        key={q}
                        className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{q}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {stage.closing && (
                  <p className="mt-auto pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {stage.closing}
                  </p>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
