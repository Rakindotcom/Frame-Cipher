'use client'

import React from 'react'
import {
  AlignLeft,
  MousePointerClick,
  ClipboardList,
  Smartphone,
  Check,
} from 'lucide-react'

const mobilePoints = [
  {
    title: 'Short Sections & Clear Hierarchy',
    icon: AlignLeft,
    paragraphs: [
      'Long blocks of text can make important information harder to find.',
      'We use meaningful headings, concise paragraphs, bullets, and clear content hierarchy where they improve comprehension.',
    ],
  },
  {
    title: 'CTA Visibility & Repetition',
    icon: MousePointerClick,
    paragraphs: [
      'Important actions should not disappear beneath large sections of copy.',
      'We recommend CTA placement based on the page structure and visitor decision points.',
    ],
  },
  {
    title: 'Form and Microcopy Considerations',
    icon: ClipboardList,
    paragraphs: ['Where a form is part of the conversion path, the copy can clarify:'],
    items: [
      'What information is required',
      'Why it is needed',
      'What happens after submission',
      'Expected response time',
      'Relevant privacy or reassurance information',
    ],
  },
  {
    title: 'Mobile Reading Flow',
    icon: Smartphone,
    paragraphs: [
      'The copy should remain understandable when sections stack vertically on mobile devices.',
      'We consider section order, headline length, paragraph density, CTA visibility, and information priority during content development.',
    ],
  },
]

export default function MobileFirst() {
  return (
    <section
      id="mobile-first"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Mobile-First Landing Page Copy That Is Easy to Scan
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Landing page copy must work on the device where the visitor actually reads it. We structure copy so important information is easier to scan across smaller screens.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {mobilePoints.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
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

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {item.items && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {item.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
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
