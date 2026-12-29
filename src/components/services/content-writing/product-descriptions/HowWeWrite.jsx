'use client'

import React from 'react'
import {
  Target,
  ListChecks,
  ShieldCheck,
  HelpCircle,
  Check,
} from 'lucide-react'

const principles = [
  {
    title: 'Lead With the Information That Matters',
    icon: Target,
    intro: 'Important product information should not be buried at the end of a long paragraph. We prioritize information based on the product and buyer journey.',
    listHeading: 'That may include:',
    items: [
      'Primary benefit',
      'Key specification',
      'Main use case',
      'Compatibility',
      'Size or material',
      'Important limitation',
      'Differentiating feature',
    ],
  },
  {
    title: 'Use Bullets Where They Improve Clarity',
    icon: ListChecks,
    intro: 'Bullets work well for information shoppers need to compare quickly.',
    listHeading: 'They can highlight:',
    items: [
      'Features',
      'Benefits',
      'Specifications',
      'Included items',
      'Compatibility',
      'Product dimensions',
      'Key use cases',
    ],
  },
  {
    title: 'Replace Vague Claims With Specific Information',
    icon: ShieldCheck,
    intro: 'Words such as “premium,” “high-quality,” and “durable” have little value without supporting information. Where verified evidence exists, we use specific details instead. That makes the product easier to evaluate and the copy more credible.',
  },
  {
    title: 'Address Purchase Questions',
    icon: HelpCircle,
    intro: 'Good product copy should reduce uncertainty. Depending on the product, shoppers may want to know:',
    listHeading: 'Key buyer questions:',
    items: [
      'Who should use it?',
      'What is it made from?',
      'How does it fit?',
      'What does it include?',
      'Is it compatible with another product?',
      'How should it be used?',
      'How should it be maintained?',
      'What makes it different?',
      'Which version should they choose?',
    ],
    closing: 'We structure the description around the questions that matter most for that product.',
  },
]

export default function HowWeWrite() {
  return (
    <section
      id="how-we-write"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Write Product Descriptions That Buyers Can Scan
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Most product pages are scanned rather than read word by word. The copy therefore needs a clear information hierarchy.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {principles.map((item, idx) => {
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

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {item.items && (
                    <div className="mt-4">
                      <p className="font-mono text-xs text-zinc-400">{item.listHeading}</p>
                      <ul className="mt-2.5 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-3">
                        {item.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-sm text-zinc-300">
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
