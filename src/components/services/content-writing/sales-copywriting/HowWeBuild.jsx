'use client'

import React from 'react'
import {
  Users,
  AlertCircle,
  Target,
  ShieldCheck,
  HelpCircle,
  MousePointerClick,
  Check,
} from 'lucide-react'

const steps = [
  {
    title: 'Audience & Buying Situation',
    icon: Users,
    intro: 'We identify who the copy needs to persuade and what situation they are already in.',
    listHeading: 'That includes:',
    items: [
      'Buyer needs',
      'Pain points',
      'Desired outcomes',
      'Awareness level',
      'Purchase motivation',
      'Common questions',
      'Decision criteria',
      'Buying objections',
    ],
    closing: 'A message written for an impulse purchase should not read like one written for a six-month B2B buying cycle.',
  },
  {
    title: 'Problem, Stakes & Desired Outcome',
    icon: AlertCircle,
    intro: 'The problem needs to be specific enough to feel relevant.',
    listHeading: 'We establish:',
    items: [
      'What the buyer is struggling with',
      'Why the problem matters',
      'What happens if it remains unresolved',
      'What the buyer actually wants instead',
    ],
    closing: 'We do not manufacture fear to create urgency. The stakes should come from the real business or customer situation.',
  },
  {
    title: 'Offer & Value Proposition',
    icon: Target,
    intro: 'The product or service needs to make sense within the argument.',
    listHeading: 'We clarify:',
    items: [
      'What is being offered',
      'Who it is for',
      'What it helps the buyer accomplish',
      'How the offer works',
      'What makes it meaningfully different',
      'What the buyer receives',
      'What action they need to take',
    ],
    closing: 'Features still matter. The job is to connect those features to the outcomes and use cases that matter to the intended buyer.',
  },
  {
    title: 'Proof & Credibility',
    icon: ShieldCheck,
    intro: 'Claims become stronger when the business can support them.',
    listHeading: 'Depending on what is available, we can work with:',
    items: [
      'Customer testimonials',
      'Case studies',
      'Verified results',
      'Product evidence',
      'Demonstrations',
      'Certifications',
      'Client quotes',
      'Relevant experience',
      'Data and documented outcomes',
    ],
    closing: 'We do not invent proof to make a page sound more convincing.',
  },
  {
    title: 'Objection Handling',
    icon: HelpCircle,
    intro: 'A prospect may understand the offer and still hesitate.',
    listHeading: 'Common objections can involve:',
    items: [
      'Price',
      'Risk',
      'Complexity',
      'Switching',
      'Implementation',
      'Trust',
      'Timing',
      'Suitability',
      'Internal approval',
      'Existing alternatives',
    ],
    closing: 'We identify the objections that matter to the specific offer and address them where they naturally fit in the argument.',
  },
  {
    title: 'CTA & Next-Step Strategy',
    icon: MousePointerClick,
    intro: 'The final action should not be unclear.',
    listHeading: 'Depending on the buying situation, the CTA may ask the reader to:',
    items: [
      'Buy',
      'Book a consultation',
      'Request a quote',
      'Schedule a demo',
      'Start a trial',
      'Submit an inquiry',
      'Contact the sales team',
      'Request a proposal',
    ],
    closing: 'The CTA is matched to the stage of the buying journey rather than forcing every visitor toward the same action.',
  },
]

export default function HowWeBuild() {
  return (
    <section
      id="how-we-build"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Build a Sales Argument
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            We do not start by choosing a copywriting formula. We start by understanding the buying decision.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  <p className="mt-4 font-mono text-xs text-zinc-400">{item.listHeading}</p>
                  <ul className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-white/[0.06] pt-3">
                    {item.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-1.5 text-xs text-zinc-200">
                        <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                    {item.closing}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
