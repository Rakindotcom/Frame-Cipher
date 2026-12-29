'use client'

import React from 'react'
import {
  Link2,
  Layout,
  Sparkles,
  ShieldCheck,
  HelpCircle,
  MousePointerClick,
  CheckCircle2,
} from 'lucide-react'

const sections = [
  {
    title: 'Traffic-to-Message Match',
    icon: Link2,
    paragraphs: [
      'The opening message should connect with what brought the visitor to the page.',
      'A Google Search visitor may need a different opening from someone arriving through a social campaign.',
    ],
  },
  {
    title: 'Headline & Value Proposition',
    icon: Layout,
    paragraphs: [
      'The headline establishes relevance.',
      'The supporting copy explains the offer and why it deserves attention.',
    ],
  },
  {
    title: 'Benefits & Offer Explanation',
    icon: Sparkles,
    paragraphs: [
      'The page then provides enough information for the visitor to understand the value of the offer.',
      'The depth depends on the product, service, price, audience, and buying decision.',
    ],
  },
  {
    title: 'Proof & Trust Signals',
    icon: ShieldCheck,
    paragraphs: [
      'Evidence supports important claims and helps reduce uncertainty.',
      'We place relevant proof near the claims or decisions it supports.',
    ],
  },
  {
    title: 'Objections & Risk Reduction',
    icon: HelpCircle,
    paragraphs: [
      'Questions and concerns should be addressed before they become reasons to leave.',
      'The page can use FAQs, policies, guarantees, process details, testimonials, or other relevant information where appropriate.',
    ],
  },
  {
    title: 'CTA & Conversion Path',
    icon: MousePointerClick,
    paragraphs: [
      'The desired action should remain clear throughout the page.',
      'The visitor should know what happens after clicking or submitting.',
    ],
  },
  {
    title: 'Final Decision Section',
    icon: CheckCircle2,
    paragraphs: [
      'The closing section brings the offer, key value, trust, and CTA together for visitors who need the full page before acting.',
    ],
  },
]

export default function Structure() {
  return (
    <section
      id="structure"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Structure a Landing Page
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            There is no single layout that works for every offer. The structure depends on the visitor&apos;s intent, the complexity of the offer, the traffic source, and the amount of information needed before the action.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((item, idx) => {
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

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
