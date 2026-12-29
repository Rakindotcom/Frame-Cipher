'use client'

import React from 'react'
import {
  FileText,
  FileSpreadsheet,
  Globe,
  Share2,
  Mail,
  Presentation,
} from 'lucide-react'

const formats = [
  {
    num: '01',
    icon: FileText,
    title: 'Full-Length Case Study',
    description:
      'The complete version provides enough detail for prospects who want to understand the customer journey.',
  },
  {
    num: '02',
    icon: FileSpreadsheet,
    title: 'Sales One-Pager',
    description:
      'A condensed version can give sales representatives a quick proof asset for meetings and follow-ups.',
  },
  {
    num: '03',
    icon: Globe,
    title: 'Website Proof Sections',
    description:
      'Relevant results and customer quotes can support service pages, landing pages, and conversion-focused sections.',
  },
  {
    num: '04',
    icon: Share2,
    title: 'Social Media Content',
    description:
      'Specific results, customer insights, process lessons, and approved quotes can become short-form social content.',
  },
  {
    num: '05',
    icon: Mail,
    title: 'Email & Newsletter Content',
    description:
      'Customer stories can provide practical examples for nurture campaigns, newsletters, and sales follow-ups.',
  },
  {
    num: '06',
    icon: Presentation,
    title: 'Presentation and Proposal Content',
    description:
      'Short case study summaries can strengthen proposals, pitch decks, and client presentations.',
  },
]

export default function MultiFormat() {
  return (
    <section
      id="multi-format"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Turn One Customer Story Into Multiple Marketing Assets
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Your research does not need to end when the case study is published. One
            well-researched customer story can become a content source for multiple
            channels.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            The exact formats depend on the original story, available evidence, and your
            marketing needs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {formats.map((format) => {
            const Icon = format.icon
            return (
              <article
                key={format.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {format.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {format.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {format.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
