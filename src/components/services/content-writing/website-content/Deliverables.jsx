'use client'

import React from 'react'
import {
  Layout,
  FileText,
  MousePointerClick,
  Search,
  Link2,
  CheckCircle2,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const deliverables = [
  {
    title: 'Page Messaging & Structure',
    icon: Layout,
    intro: 'We define what each page needs to communicate and how the information should be organized.',
    listHeading: 'This can include:',
    items: [
      'Page purpose',
      'Target audience',
      'Core message',
      'Section hierarchy',
      'Content priorities',
      'CTA direction',
    ],
  },
  {
    title: 'Website Copy',
    icon: FileText,
    intro: 'You receive the finished copy written for the specific page, audience, brand voice, and business objective.',
  },
  {
    title: 'CTA & Conversion Messaging',
    icon: MousePointerClick,
    intro: 'Where appropriate, we develop calls to action that clearly communicate the next step.',
    listHeading: 'Examples can include:',
    items: [
      'Request a Quote',
      'Book a Consultation',
      'Schedule a Call',
      'Get Started',
      'Request Pricing',
      'Contact the Team',
    ],
    closing: "The CTA should match the page's purpose and the visitor's likely decision stage.",
  },
  {
    title: 'SEO-Aware Recommendations',
    icon: Search,
    intro: 'Website content can be written with search visibility in mind without turning the page into keyword-heavy copy.',
    listHeading: 'Depending on scope, recommendations can include:',
    items: [
      'Primary topic or keyword direction',
      'Search-aware headings',
      'Title recommendations',
      'Meta description recommendations',
      'Relevant terminology',
      'Content hierarchy',
      'FAQ opportunities',
      'Search-focused page structure',
    ],
    closing: 'SEO considerations should support clear communication rather than make the copy unnatural.',
  },
  {
    title: 'Internal-Link Recommendations',
    icon: Link2,
    intro: 'Relevant internal links can help visitors discover related pages and help search engines understand the relationship between pages.',
    listHeading: 'We can recommend links between:',
    items: [
      'Service pages',
      'Supporting content',
      'Products',
      'Categories',
      'Location pages',
      'Blog content',
      'Related business pages',
    ],
    closing: 'Anchor text and placement should make sense in context rather than forcing keywords into every link.',
  },
  {
    title: 'Revision & Final Delivery',
    icon: CheckCircle2,
    intro: 'Your content is reviewed against the agreed brief and project requirements. After your feedback, revisions are incorporated within the agreed revision scope before final delivery.',
  },
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What You Receive With Your Website Content
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Website content writing should provide more than a block of text. Depending on the project scope, your deliverables can include:
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request a Website Content Sample
            </PosterButton>
          </div>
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
                    <div className="mt-4">
                      <p className="font-mono text-xs text-zinc-400">{item.listHeading}</p>
                      <ul className="mt-2.5 space-y-2 border-t border-white/[0.06] pt-3">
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
