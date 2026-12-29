'use client'

import React from 'react'
import {
  Target,
  Sparkles,
  Award,
  AlignLeft,
  ShieldCheck,
  Link2,
} from 'lucide-react'

const traits = [
  {
    title: 'Relevant to the Searcher',
    icon: Target,
    paragraphs: [
      'The content should answer the question or support the task behind the search.',
    ],
  },
  {
    title: 'Useful Beyond the Search Result',
    icon: Sparkles,
    paragraphs: [
      'Readers should gain something valuable after visiting the page, rather than finding another generic summary they could get anywhere.',
    ],
  },
  {
    title: 'Original and Specific',
    icon: Award,
    paragraphs: [
      'Useful original information can include first-hand experience, expert input, unique examples, original data, client-approved insights, or a genuinely useful perspective.',
      "Google's current guidance for AI search also emphasizes unique, non-commodity content and information that adds value beyond what is already widely available.",
    ],
  },
  {
    title: 'Easy to Read and Navigate',
    icon: AlignLeft,
    paragraphs: [
      'Clear headings, concise paragraphs, useful lists, examples, and logical sequencing make complex subjects easier to understand.',
    ],
  },
  {
    title: 'Supported by Evidence Where Needed',
    icon: ShieldCheck,
    paragraphs: [
      'Claims that depend on current statistics, research, regulations, industry data, or other external facts should be appropriately researched and supported.',
    ],
  },
  {
    title: 'Connected to the Rest of the Website',
    icon: Link2,
    paragraphs: [
      'A blog article should not exist as an isolated page.',
      'Where relevant, it should connect readers to related content, services, products, categories, and other useful resources.',
    ],
  },
]

export default function WorthPublishing() {
  return (
    <section
      id="worth-publishing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Makes an SEO Blog Post Worth Publishing?
          </h2>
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
