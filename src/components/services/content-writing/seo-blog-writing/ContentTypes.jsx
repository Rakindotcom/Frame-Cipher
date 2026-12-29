'use client'

import React from 'react'
import {
  BookOpen,
  ListChecks,
  GitCompare,
  Award,
  Network,
} from 'lucide-react'

const contentTypes = [
  {
    title: 'Informational Blog Posts',
    icon: BookOpen,
    paragraphs: [
      'Articles that answer relevant questions and help potential customers understand a topic, problem, product, service, or industry.',
    ],
  },
  {
    title: 'How-To Guides & Tutorials',
    icon: ListChecks,
    paragraphs: [
      'Step-by-step content that helps readers understand how to complete a task, solve a problem, or make better use of a product or service.',
    ],
  },
  {
    title: 'Commercial & Comparison Content',
    icon: GitCompare,
    paragraphs: [
      'Content for searches where readers are researching solutions, comparing options, evaluating products, or moving closer to a buying decision.',
    ],
  },
  {
    title: 'Industry & Thought-Leadership Articles',
    icon: Award,
    paragraphs: [
      'Research-driven content that explains industry developments, expert perspectives, business challenges, and useful insights.',
      'Where genuine first-hand expertise is available, we can incorporate client input, interviews, examples, data, or original viewpoints.',
    ],
  },
  {
    title: 'Supporting Content for Topic Clusters',
    icon: Network,
    paragraphs: [
      'Supporting articles can be planned around broader topic coverage and connected through internal links to relevant pillar, service, category, or product pages.',
      'The goal is to build a useful information structure rather than publish disconnected articles simply to increase volume.',
    ],
  },
]

export default function ContentTypes() {
  return (
    <section
      id="content-types"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Types of SEO &amp; Blog Content We Write
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {contentTypes.map((item, idx) => {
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

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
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
