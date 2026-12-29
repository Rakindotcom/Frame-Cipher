'use client'

import React from 'react'
import {
  Target,
  Search,
  GitCompare,
  FileText,
  Users,
  SlidersHorizontal,
  RefreshCw,
  Check,
} from 'lucide-react'

const steps = [
  {
    title: 'Start With Search Intent',
    icon: Target,
    paragraphs: [
      'We begin by understanding what the searcher is trying to accomplish.',
      'A keyword alone does not explain the entire search intent.',
      'The surrounding SERP, query language, content types, and business context help determine what the page should actually address.',
    ],
  },
  {
    title: 'Analyze the Current SERP',
    icon: Search,
    paragraphs: [
      'We examine relevant search results to understand the type, depth, format, and scope of content currently competing for attention.',
      'This helps identify what the new content needs to explain and where there may be opportunities to add useful information.',
    ],
  },
  {
    title: 'Identify the Content Gap',
    icon: GitCompare,
    paragraphs: [
      "We look beyond obvious keywords to find missing questions, weak explanations, outdated information, and useful angles that may improve the content's value.",
      'The objective is to create something useful rather than produce another slightly rewritten version of existing articles.',
    ],
  },
  {
    title: 'Build the Brief',
    icon: FileText,
    paragraphs: ['The research is converted into a practical content brief.'],
    listHeading: 'The brief gives the writer a clear understanding of:',
    items: [
      'Who the content is for',
      'What question it needs to answer',
      'What the reader should understand',
      'What sections are required',
      'What evidence or input is needed',
      'What the next action should be',
    ],
  },
  {
    title: 'Write for People First',
    icon: Users,
    paragraphs: [
      'The finished article should be easy to understand, useful, and appropriate for the intended audience.',
      'That means clear explanations, logical structure, useful examples, natural language, and enough depth to satisfy the topic without padding the page with unnecessary words.',
      'Google explicitly states that there is no preferred word count. Content length should therefore be determined by the topic and user need rather than an arbitrary target.',
    ],
  },
  {
    title: 'Optimize the Finished Content',
    icon: SlidersHorizontal,
    paragraphs: ['After the writing is complete, SEO requirements are reviewed.'],
    listHeading: 'We look at:',
    items: [
      'Search-intent alignment',
      'Topic coverage',
      'Heading structure',
      'Natural keyword use',
      'Internal linking',
      'Metadata',
      'Readability',
      'Supporting information',
      'CTA alignment',
    ],
    closing: 'SEO should improve discoverability and understanding without making the content unnatural.',
  },
  {
    title: 'Review and Improve',
    icon: RefreshCw,
    paragraphs: [
      'The content is reviewed against the agreed brief and client requirements.',
      'Where ongoing performance data is available, future content decisions can also be informed by what the website is actually earning visibility for, what readers are responding to, and where additional coverage may be useful.',
    ],
  },
]

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Approach SEO Content Writing
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <article
                key={step.title}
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
                    {step.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {step.items && (
                    <div className="mt-4">
                      <p className="font-mono text-xs text-zinc-400">{step.listHeading}</p>
                      <ul className="mt-2.5 space-y-2 border-t border-white/[0.06] pt-3">
                        {step.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {step.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
                      {step.closing}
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
