'use client'

import React from 'react'
import {
  ClipboardList,
  Search,
  PenTool,
  CheckCircle2,
  MessageSquare,
  Send,
} from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const phases = [
  {
    title: 'Discovery & Requirements',
    icon: ClipboardList,
    paragraphs: [
      'We first understand the business, audience, content purpose, target market, brand voice, publishing environment, references, deadlines, and required deliverables.',
    ],
  },
  {
    title: 'Research & Content Brief',
    icon: Search,
    paragraphs: [
      'For research-heavy or SEO-focused content, we review the topic, search intent, relevant competitors, available business information, supporting evidence, and content requirements.',
      'The result is a clear direction for the writer.',
    ],
  },
  {
    title: 'Drafting',
    icon: PenTool,
    paragraphs: [
      'The content is written around the approved direction and the specific job the piece needs to perform.',
      'We focus on clarity, usefulness, structure, tone, and natural flow.',
    ],
  },
  {
    title: 'Editing & Quality Review',
    icon: CheckCircle2,
    paragraphs: [
      'The draft is reviewed for structure, readability, consistency, factual issues that can be checked, SEO requirements where applicable, and alignment with the brief.',
    ],
  },
  {
    title: 'Client Review & Revisions',
    icon: MessageSquare,
    paragraphs: [
      'You review the draft and provide feedback.',
      'We refine the content within the agreed revision scope before final approval.',
    ],
  },
  {
    title: 'Final Delivery & Ongoing Support',
    icon: Send,
    paragraphs: [
      'The final content is delivered in the agreed format and can be prepared for website publishing, CMS entry, campaign use, or internal implementation depending on the project.',
      'Ongoing monthly support is available for businesses with recurring content requirements.',
    ],
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              How Our Content Writing Process Works
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Our process changes slightly by content type, but the core workflow remains consistent.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Start Your Content Project
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, idx) => {
            const Icon = phase.icon
            return (
              <article
                key={phase.title}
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
                    {phase.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {phase.paragraphs.map((p) => (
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
