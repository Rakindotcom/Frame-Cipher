'use client'

import React from 'react'
import {
  Users,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  ArrowRightCircle,
  Search,
} from 'lucide-react'

const traits = [
  {
    title: 'Match the Audience',
    icon: Users,
    paragraphs: [
      "The writing should reflect the reader's knowledge, needs, questions, objections, and stage in the buying journey.",
    ],
  },
  {
    title: 'Answer the Right Question',
    icon: HelpCircle,
    paragraphs: [
      'A long article that avoids the main question is not more useful because it is longer.',
      'The important information should be easy to find and understand.',
    ],
  },
  {
    title: 'Communicate Clearly',
    icon: MessageSquare,
    paragraphs: [
      'Strong content uses logical structure, appropriate language, useful examples, and concise explanations.',
      'Complex subjects can still be explained clearly without removing important detail.',
    ],
  },
  {
    title: 'Build Trust',
    icon: ShieldCheck,
    paragraphs: [
      'Trust can come from accurate information, relevant experience, specific examples, transparent limitations, original insights, customer evidence, and appropriate sources.',
    ],
  },
  {
    title: 'Guide the Next Action',
    icon: ArrowRightCircle,
    paragraphs: [
      'The reader should understand what to do next when the content has a meaningful next step.',
      'That action may be educational rather than commercial.',
    ],
  },
  {
    title: 'Support Search Visibility',
    icon: Search,
    paragraphs: [
      'For SEO-focused content, structure and language should help search engines understand the topic while keeping the actual writing useful for people.',
      'Search optimization should strengthen the content rather than make it harder to read.',
    ],
  },
]

export default function WhatGoodContentDoes() {
  return (
    <section
      id="quality-outcomes"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What High-Quality Content Should Actually Do
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            High-quality content is not defined by word count alone. It should perform the job it was created to perform.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {traits.map((trait, idx) => {
            const Icon = trait.icon
            return (
              <article
                key={trait.title}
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
                    {trait.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {trait.paragraphs.map((p) => (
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
