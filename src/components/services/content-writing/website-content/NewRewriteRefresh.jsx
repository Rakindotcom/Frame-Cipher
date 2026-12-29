'use client'

import React from 'react'
import {
  FilePlus2,
  RefreshCw,
  FileEdit,
  Sparkles,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const scenarios = [
  {
    title: 'New Website Content',
    icon: FilePlus2,
    intro: 'New content may be appropriate when:',
    items: [
      'You are launching a new website',
      'A page does not exist yet',
      'You are introducing a new service',
      'You are entering a new market',
      'Your current positioning has changed',
      'Important information is missing',
    ],
  },
  {
    title: 'Full Website Rewrite',
    icon: RefreshCw,
    intro: 'A broader rewrite may make sense when:',
    items: [
      'Multiple pages have inconsistent messaging',
      'The business has significantly changed',
      'The website communicates an outdated offer',
      'The current copy is generic throughout the site',
      'The brand has been repositioned',
      'Different writers have created disconnected pages',
    ],
  },
  {
    title: 'Individual Page Rewrite',
    icon: FileEdit,
    intro: 'A full website rewrite is not always necessary. Sometimes one page needs attention, such as:',
    items: [
      'Homepage',
      'Service page',
      'About page',
      'Pricing page',
      'Location page',
      'Product page',
    ],
    closing: 'We can scope individual-page projects where that is more appropriate.',
  },
  {
    title: 'Content Refresh',
    icon: Sparkles,
    intro: 'A refresh may be enough when the existing page has a good foundation but needs:',
    items: [
      'Updated information',
      'Clearer wording',
      'Better section structure',
      'Stronger differentiation',
      'Updated CTAs',
      'New proof',
      'Better internal links',
      'Alignment with current business positioning',
    ],
  },
]

export default function NewRewriteRefresh() {
  return (
    <section
      id="new-rewrite-refresh"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              When Your Website Needs New Content, a Rewrite, or a Refresh
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Not every website needs a complete rewrite. The right approach depends on what is currently wrong with the content.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request a Website Content Review
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {scenarios.map((item, idx) => {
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

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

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
