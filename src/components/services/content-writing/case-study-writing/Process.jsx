'use client'

import React from 'react'
import { Check, Compass, Mic, PenTool, ShieldCheck, Send } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Compass,
    title: 'Story Selection & Scoping',
    description:
      'We identify the customer story, define the intended audience, establish the key outcome, and determine what evidence is available. We also clarify the intended use of the case study.',
  },
  {
    num: '02',
    icon: Mic,
    title: 'Interviews & Research',
    description:
      'We conduct structured interviews with the customer and relevant internal team members. We gather project details, results, timelines, quotes, and supporting information.',
  },
  {
    num: '03',
    icon: PenTool,
    title: 'Story Development & Drafting',
    description:
      "We organize the research into a clear narrative. The draft connects the customer's challenge, solution, process, and outcome without turning the story into a generic sales pitch.",
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Review, Fact-Checking & Revisions',
    description: 'We review the draft for:',
    items: [
      'Accuracy',
      'Clarity',
      'Narrative flow',
      'Data consistency',
      'Quote accuracy',
      'Brand alignment',
      'Reader relevance',
    ],
    closing: 'Your feedback is incorporated during the agreed revision stage.',
  },
  {
    num: '05',
    icon: Send,
    title: 'Client Approval & Final Delivery',
    description:
      'Where customer approval is required, we coordinate the review process. Once the necessary approvals are complete, we deliver the final case study in the agreed format. Additional content adaptations can be included based on the project scope.',
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Our Case Study Writing Process
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Every project follows a structured process from story selection through
            approval.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    Step {step.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {step.description}
                </p>

                {step.items && (
                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {step.items.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{check}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {step.closing && (
                  <p className="mt-auto pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.closing}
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
