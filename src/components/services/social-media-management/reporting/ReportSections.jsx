'use client'

import React from 'react'
import {
  FileText,
  Layers,
  Award,
  Users,
  Lightbulb,
  ArrowRightCircle,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const reportParts = [
  {
    title: 'Executive Performance Summary',
    icon: FileText,
    intro: "A concise overview of the month's most important developments.",
    listHeading: 'This section highlights:',
    items: [
      'Major gains',
      'Significant declines',
      'Important campaigns',
      'Top-performing content',
      'Key audience changes',
      'Major opportunities',
      'Important issues',
    ],
  },
  {
    title: 'Platform-by-Platform Analysis',
    icon: Layers,
    intro: 'Each active platform is reviewed within its own context.',
    listHeading: 'The analysis can include relevant:',
    items: [
      'Reach',
      'Engagement',
      'Audience growth',
      'Content performance',
      'Video performance',
      'Traffic',
      'Campaign activity',
      'Community activity',
    ],
  },
  {
    title: 'Content & Campaign Highlights',
    icon: Award,
    intro: 'We identify the content and campaigns that deserve attention rather than hiding them inside averages.',
    listHeading: 'This can include:',
    items: [
      'Top-performing posts',
      'Underperforming posts',
      'Strong content formats',
      'Strong topics',
      'Campaign highlights',
      'Notable audience responses',
    ],
  },
  {
    title: 'Audience Insights',
    icon: Users,
    intro: 'Where platform data is available, we review meaningful changes in:',
    listHeading: 'Reviewed audience signals:',
    items: [
      'Audience growth',
      'Demographics',
      'Location',
      'Activity',
      'Audience response',
      'Audience composition',
    ],
  },
  {
    title: 'Key Learnings & Opportunities',
    icon: Lightbulb,
    intro: 'This is where the data becomes useful.',
    listHeading: 'We summarize what the reporting period suggests about:',
    items: [
      'Audience preferences',
      'Content direction',
      'Campaign opportunities',
      'Platform priorities',
      'Messaging',
      'Creative formats',
    ],
  },
  {
    title: 'Next-Month Recommendations',
    icon: ArrowRightCircle,
    intro: 'Every reporting cycle should create a practical starting point for the next one.',
    listHeading: 'Recommendations can be translated into:',
    items: [
      'Content priorities',
      'Campaign actions',
      'Testing ideas',
      'Platform adjustments',
      'Community actions',
      'Measurement improvements',
    ],
  },
]

export default function ReportSections() {
  return (
    <section
      id="report-sections"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What&apos;s Included in Your Monthly Social Media Report
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              A typical report can include the following sections, adjusted to your business goals and selected scope.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Request a Sample Report
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reportParts.map((part, idx) => {
            const Icon = part.icon
            return (
              <article
                key={part.title}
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
                    {part.title}
                  </h3>

                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {part.intro}
                  </p>

                  <p className="mt-4 font-mono text-xs text-zinc-400">
                    {part.listHeading}
                  </p>

                  <ul className="mt-3 space-y-2 border-t border-white/[0.06] pt-4">
                    {part.items.map((bullet) => (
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
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
