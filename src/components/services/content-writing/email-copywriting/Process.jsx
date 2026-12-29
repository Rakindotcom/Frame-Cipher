'use client'

import {
  Search,
  Map,
  Sparkles,
  PenTool,
  MessageSquare,
  Send,
  BarChart3,
} from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Initial Strategy & Audience Review',
    description:
      'We review the audience, offer, customer journey, existing email communication, and available performance information.',
  },
  {
    num: '02',
    icon: Map,
    title: 'Campaign & Sequence Planning',
    description:
      'We define what each email needs to accomplish and how the messages connect.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Subject Line & Message Development',
    description:
      'We develop subject lines, preview text, openings, body copy, proof, and CTAs as one communication system.',
  },
  {
    num: '04',
    icon: PenTool,
    title: 'Drafting & Refinement',
    description:
      'The copy is written around the agreed objective, audience, brand voice, and sequence structure.',
  },
  {
    num: '05',
    icon: MessageSquare,
    title: 'Review & Revision',
    description:
      'You review the draft and provide factual, strategic, or brand-level feedback. The agreed revision round is then incorporated before final delivery.',
  },
  {
    num: '06',
    icon: Send,
    title: 'Platform-Ready Delivery',
    description:
      'The final copy is delivered in an implementation-friendly format for your existing email platform or internal marketing workflow.',
  },
  {
    num: '07',
    icon: BarChart3,
    title: 'Performance Feedback',
    description:
      'Where campaign data is available, future copy can be refined using meaningful performance indicators such as clicks, replies, conversions, unsubscribes, and other relevant metrics. Open rates can also be reviewed as a directional metric, but they should not be treated as the only measure of email performance.',
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="border-t border-white/[0.08] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Our Email Copywriting Process
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <Icon className="h-7 w-7 text-purple-600 shrink-0" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      STEP {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium tracking-tight text-white mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
