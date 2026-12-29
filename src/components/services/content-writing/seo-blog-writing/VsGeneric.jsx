'use client'

import React from 'react'
import {
  KeyRound,
  Target,
  AlignLeft,
  Link2,
  RefreshCw,
} from 'lucide-react'

const differences = [
  {
    title: 'Topic Selection',
    icon: KeyRound,
    paragraphs: [
      'Generic blog writing may start with a topic idea.',
      'SEO content starts with understanding whether the topic aligns with an actual search opportunity and business need.',
    ],
  },
  {
    title: 'Search Intent',
    icon: Target,
    paragraphs: [
      'SEO content considers what the searcher is trying to accomplish and what type of information can satisfy that intent.',
    ],
  },
  {
    title: 'Content Structure',
    icon: AlignLeft,
    paragraphs: [
      'SEO content uses research and logical structure to make the topic easier to understand and navigate.',
    ],
  },
  {
    title: 'Internal Linking',
    icon: Link2,
    paragraphs: [
      'Relevant SEO content can connect readers to related articles, services, products, categories, and other important pages.',
    ],
  },
  {
    title: 'Ongoing Optimization',
    icon: RefreshCw,
    paragraphs: [
      'SEO content can be reviewed after publication to identify opportunities for updating, expanding, consolidating, or improving future content.',
    ],
  },
]

export default function VsGeneric() {
  return (
    <section
      id="vs-generic"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            SEO Content vs. Generic Blog Writing
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Not every blog article is an SEO content project. The difference is not simply the number of keywords in an article. It is the planning and optimization process behind the content.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {differences.map((item, idx) => {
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
