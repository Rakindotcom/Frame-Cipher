'use client'

import React from 'react'
import {
  FileText,
  PenTool,
  MousePointerClick,
  Layout,
  Search,
  CheckCircle2,
  Check,
} from 'lucide-react'

const deliverables = [
  {
    title: 'Research & Messaging Brief',
    icon: FileText,
    intro: 'A working understanding of:',
    items: [
      'Offer',
      'Audience',
      'Conversion goal',
      'Traffic source',
      'Key objections',
      'Differentiators',
      'Available proof',
    ],
  },
  {
    title: 'Complete Landing Page Copy',
    icon: PenTool,
    intro: 'Copy for the agreed page structure, including relevant sections such as:',
    items: [
      'Hero',
      'Benefits',
      'Features',
      'Offer',
      'Proof',
      'Objections',
      'FAQs',
      'CTA sections',
    ],
    closing: 'Exact sections depend on the campaign.',
  },
  {
    title: 'CTA & Microcopy Recommendations',
    icon: MousePointerClick,
    intro: 'We provide CTA language and supporting microcopy aligned with the desired action.',
  },
  {
    title: 'Section Structure',
    icon: Layout,
    intro: 'The copy is organized into a practical page structure so your designer or developer can understand how each section contributes to the conversion path.',
  },
  {
    title: 'SEO-Aware Recommendations',
    icon: Search,
    intro: 'Where relevant, delivery can include:',
    items: [
      'SEO title direction',
      'Meta description',
      'Heading structure',
      'Primary topic',
      'Search-aware terminology',
      'Internal-link recommendations',
    ],
  },
  {
    title: 'Revision & Final Delivery',
    icon: CheckCircle2,
    intro: 'The agreed revision round is used to refine messaging, accuracy, tone, structure, and business requirements before final delivery.',
  },
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What You Receive With Your Landing Page Copy
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item, idx) => {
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

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {item.items && (
                    <ul className="mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-4">
                      {item.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                      {item.closing}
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
