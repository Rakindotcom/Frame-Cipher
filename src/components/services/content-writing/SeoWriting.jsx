'use client'

import React from 'react'
import {
  KeyRound,
  Search,
  GitCompare,
  FileText,
  Link2,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const steps = [
  {
    title: 'Keyword & Topic Research',
    icon: KeyRound,
    paragraphs: [
      'We identify relevant search terms, topics, questions, entities, and content opportunities based on your business, audience, market, and goals.',
      'Keyword research helps determine what to write about. It does not determine every sentence that belongs in the final article.',
    ],
  },
  {
    title: 'Search Intent & SERP Analysis',
    icon: Search,
    paragraphs: [
      'We examine the type of content appearing for the target query and the intent it appears to satisfy.',
      'Depending on the query, that may mean informational guides, commercial comparisons, service pages, product pages, local results, or another format.',
      'The content structure should reflect the actual search task.',
    ],
  },
  {
    title: 'Competitor & Content Gap Analysis',
    icon: GitCompare,
    paragraphs: [
      'We review competing content to identify useful coverage, missing questions, weak explanations, structural opportunities, and ways to make the new content more useful.',
      'The objective is not to copy competitors. It is to understand the information landscape and create a stronger, more relevant piece.',
    ],
  },
  {
    title: 'Content Brief & Structure',
    icon: FileText,
    paragraphs: [
      'Before long-form writing begins, we can define the primary topic, search intent, audience, angle, key sections, supporting topics, entities, internal-link opportunities, CTA, and other project requirements.',
      'This gives the writer a clear direction before drafting starts.',
    ],
  },
  {
    title: 'On-Page SEO & Internal Linking',
    icon: Link2,
    paragraphs: [
      'Where SEO is part of the scope, content can be structured around logical headings, natural keyword use, related terms, internal linking opportunities, metadata, FAQs, and other relevant on-page elements.',
      'We avoid forcing exact-match keywords into places where they make the writing unnatural.',
    ],
  },
  {
    title: 'AEO, GEO & Helpful Content Considerations',
    icon: Sparkles,
    paragraphs: [
      'Content may also be structured to make important answers easier to understand and extract across modern search and AI-driven discovery environments.',
      'That means clear answers, useful context, logical headings, concise definitions, relevant entities, first-hand information where available, and evidence-backed claims.',
      'AEO or GEO is not a separate trick added after writing. It should support the same goal: making useful information clear, accessible, and trustworthy.',
    ],
  },
  {
    title: 'Editing, Review & Optimization',
    icon: CheckCircle2,
    paragraphs: [
      'Writing is reviewed for clarity, structure, accuracy, readability, brand voice, search alignment, and the requirements defined in the brief.',
      'Client feedback is incorporated within the agreed revision scope before final delivery.',
    ],
  },
]

export default function SeoWriting() {
  return (
    <section
      id="seo-writing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              SEO Content Writing That Starts With Search Intent
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              SEO content should not begin with keyword placement. It should begin with understanding what the searcher wants and what information would genuinely satisfy that intent.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request an SEO Content Sample
            </PosterButton>
          </div>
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

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {step.paragraphs.map((p) => (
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
