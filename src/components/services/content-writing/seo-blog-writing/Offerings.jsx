'use client'

import React from 'react'
import {
  KeyRound,
  Search,
  GitCompare,
  FileText,
  PenTool,
  Link2,
  RefreshCw,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    title: 'Keyword & Topic Research',
    icon: KeyRound,
    intro: [
      'We identify relevant search terms, topics, questions, and content opportunities based on your business, audience, market, and existing website.',
    ],
    listHeading: 'Research can consider:',
    items: [
      'Search intent',
      'Relevant keyword themes',
      'Topic relevance',
      'Existing website coverage',
      'Competitor content',
      'Search-result patterns',
      'Supporting questions and subtopics',
      'Business and conversion relevance',
    ],
    closing: [
      'The goal is not to collect the largest possible list of keywords. It is to identify topics worth creating useful content around.',
    ],
  },
  {
    title: 'Search Intent & SERP Analysis',
    icon: Search,
    intro: [
      'Before writing, we examine what users are likely trying to accomplish with the target search and what types of pages currently appear for it.',
    ],
    listHeading: 'Depending on the query, the SERP may favor:',
    items: [
      'Informational guides',
      'How-to content',
      'Commercial investigations',
      'Comparisons',
      'Product-related content',
      'Service content',
      'Local results',
      'Other search formats',
    ],
    closing: [
      'The content structure should reflect the search task rather than forcing every topic into the same blog template.',
    ],
  },
  {
    title: 'Competitor & Content Gap Analysis',
    icon: GitCompare,
    intro: [
      'We review relevant competing content to understand what it covers, where it is useful, where information is missing, and where a new piece can provide additional value.',
    ],
    listHeading: 'This can reveal:',
    items: [
      'Missing subtopics',
      'Unanswered questions',
      'Weak explanations',
      'Outdated information',
      'Structural opportunities',
      'Internal-link opportunities',
      'Topics your website has not covered',
    ],
    closing: [
      "We use competitor research to understand the search landscape, not to reproduce another website's content.",
    ],
  },
  {
    title: 'Content Brief & Topic Structure',
    icon: FileText,
    intro: ['A strong article starts before the first paragraph.'],
    listHeading: 'For appropriate projects, we develop a content brief covering:',
    items: [
      'Primary topic',
      'Search intent',
      'Target audience',
      'Content angle',
      'Main sections',
      'Supporting topics',
      'Relevant entities',
      'Internal-link opportunities',
      'CTA',
      'Research requirements',
      'Content-specific instructions',
    ],
    closing: ['This gives the writing a clear purpose before drafting begins.'],
  },
  {
    title: 'SEO Blog Writing & Editing',
    icon: PenTool,
    intro: ['We write the article around the approved brief, search intent, audience, and subject.'],
    listHeading: 'Depending on the project, this can include:',
    items: [
      'Blog articles',
      'Educational guides',
      'How-to content',
      'Industry articles',
      'Commercial content',
      'Comparison content',
      'Thought-leadership pieces',
      'Supporting topic-cluster content',
    ],
    closing: [
      'Writing is reviewed for clarity, structure, factual accuracy within the agreed research scope, brand voice, readability, and SEO requirements.',
    ],
  },
  {
    title: 'On-Page SEO & Internal Linking',
    icon: Link2,
    intro: ['Where included in the scope, we optimize the finished content around relevant on-page requirements.'],
    listHeading: 'This can include:',
    items: [
      'Title and meta description recommendations',
      'Logical heading structure',
      'Natural keyword placement',
      'Related terms and entities',
      'Internal linking opportunities',
      'Descriptive anchor text',
      'FAQ sections where genuinely useful',
      'Image and alt-text guidance',
    ],
    closing: [
      "Google's guidance also recommends making important content available in textual form, maintaining crawlable internal links, and following standard SEO fundamentals for AI search experiences.",
    ],
  },
  {
    title: 'Content Refresh & Updating',
    icon: RefreshCw,
    intro: ['Existing content can become outdated, incomplete, or less competitive over time.'],
    listHeading: 'We can review older articles for:',
    items: [
      'Outdated facts',
      'Missing information',
      'Search-intent changes',
      'Thin sections',
      'Weak structure',
      'Declining performance',
      'New competitor coverage',
      'Internal-link opportunities',
    ],
    closing: [
      'A refresh may involve updating information, restructuring sections, expanding useful coverage, improving clarity, strengthening internal links, or changing the content angle where the original approach is no longer appropriate.',
    ],
  },
  {
    title: 'Publishing & Performance Support',
    icon: BarChart3,
    intro: ['Content can be delivered in a publish-ready format for your CMS or publishing workflow.'],
    listHeading: 'Depending on the agreed scope, support can include:',
    items: [
      'CMS-ready formatting',
      'Heading structure',
      'Internal-link recommendations',
      'Image guidance',
      'Alt-text recommendations',
      'Metadata recommendations',
      'Publishing support',
      'Search performance review',
      'Future content recommendations',
    ],
    closing: [
      'Performance monitoring does not guarantee a particular ranking. It helps identify what is happening after publication and where future improvement may be useful.',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What Our SEO &amp; Blog Writing Service Includes
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request an SEO Content Sample
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {offerings.map((item, idx) => {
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

                  <div className="mt-3 space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-5 font-mono text-xs text-zinc-400">
                    {item.listHeading}
                  </p>

                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.closing.map((p) => (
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
