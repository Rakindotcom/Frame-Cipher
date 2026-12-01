'use client'

import React from 'react'
import {
  Search,
  Compass,
  FileText,
  Code2,
  Network,
  BarChart3,
  RefreshCw,
  Eye,
  Check,
} from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Page & Search Intent Audit',
    para1:
      "We begin by reviewing the target page, its current search visibility, target queries, existing content, and the search results for relevant terms. We examine what type of content Google currently surfaces and identify whether the page's purpose matches that intent.",
    details: [
      'Existing rankings and Search Console data',
      'Current titles and descriptions',
      'Heading structure and content depth',
      'Internal links and search competitors',
      'Related queries and existing page performance',
    ],
  },
  {
    num: '02',
    icon: Compass,
    title: 'Keyword-to-Page Mapping',
    para1:
      'We determine which important queries belong to which pages. This helps prevent multiple pages from competing for the same search intent while identifying opportunities where an important keyword does not have a suitable target page.',
    para2:
      'We map primary, secondary, and supporting terms based on relevance rather than trying to assign a large number of keywords to every URL.',
  },
  {
    num: '03',
    icon: FileText,
    title: 'Content & Structure Planning',
    para1:
      "After understanding the search intent and keyword relationship, we determine what the page should contain. The structure is designed around the user's needs rather than a fixed template.",
    details: [
      'Recommended page sections and missing topics',
      'Supporting concepts and heading hierarchy',
      'Content priorities and internal-link opportunities',
      'Metadata recommendations and CTA placement',
      'Content consolidation opportunities',
    ],
  },
  {
    num: '04',
    icon: Code2,
    title: 'Implementation',
    para1:
      "Approved recommendations are implemented according to the project scope. Where development work is required beyond the on-page scope, we coordinate with your existing developers or Framecipher's development team.",
    details: [
      'Content rewriting & new content creation',
      'Metadata updates & heading restructuring',
      'Internal-link placement & image optimization',
      'URL recommendations & schema implementation',
      'Content formatting & page-level UX improvements',
    ],
  },
  {
    num: '05',
    icon: Network,
    title: 'Internal Linking',
    para1:
      'We identify contextual opportunities to connect the optimized page with related content across the website. This can strengthen topical relationships, improve navigation, and help important pages become easier to discover.',
    para2:
      'Internal linking is reviewed as part of the wider website structure rather than treated as a fixed number of links per page.',
  },
  {
    num: '06',
    icon: BarChart3,
    title: 'Performance Review',
    para1:
      'After implementation, we monitor relevant search and engagement signals. We use the available evidence to determine whether additional optimization is justified.',
    details: [
      'Organic impressions, clicks, and CTR',
      'Query visibility and ranking changes',
      'Page-level traffic and Search Console data',
      'Conversion or lead data where available',
    ],
  },
  {
    num: '07',
    icon: RefreshCw,
    title: 'Ongoing Refinement',
    para1:
      'Search results continue to change after a page is optimized. When ongoing optimization is included, we review performance and identify opportunities for refinement rather than repeatedly changing pages without evidence.',
    para2:
      'This can include content updates, metadata adjustments, internal-link improvements, search-intent changes, and competitive content analysis.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Intro (100% Solid White H2, Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Approach On-Page SEO.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We use a structured workflow so optimization decisions are based on evidence rather than a generic checklist.
          </p>
        </div>

        {/* 7 Steps + Governance Card (xl:grid-cols-4 prevents cramped lines on 1024px) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      Step {step.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.para1}
                  </p>

                  {step.para2 && (
                    <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-400">
                      {step.para2}
                    </p>
                  )}

                  {step.details && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {step.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200">
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}

          {/* 8th Governance Card to balance 4x2 grid */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-purple-600/40 bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-purple-600/60 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Eye
                  className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                  08
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                Review-Based Implementation
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                We work with a review and approval process so important content changes do not go live without your visibility. Essential for brand messaging, technical claims, and pricing integrity.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-sm font-normal text-zinc-200">
              <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>Full Staging Approval Included</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
