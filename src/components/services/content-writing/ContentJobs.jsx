'use client'

import React from 'react'
import {
  Search,
  BookOpen,
  Megaphone,
  Award,
  ArrowRightCircle,
} from 'lucide-react'

const jobs = [
  {
    title: 'Writing to Be Found',
    icon: Search,
    paragraphs: [
      "SEO and blog content needs to address the searcher's actual intent while providing useful, well-structured information.",
      'The objective is to create content that can compete for relevant search visibility while remaining valuable to the person who lands on the page.',
    ],
  },
  {
    title: 'Writing to Explain',
    icon: BookOpen,
    paragraphs: [
      'Website and product content needs to make important information easy to understand.',
      'Visitors should be able to identify what you offer, who it is for, why it matters, and what they can do next without working through unnecessary complexity.',
    ],
  },
  {
    title: 'Writing to Persuade',
    icon: Megaphone,
    paragraphs: [
      'Landing pages, sales pages, and email campaigns are designed around action.',
      "The copy needs to connect the offer with the audience's needs, address relevant objections, establish trust, and make the next step clear.",
    ],
  },
  {
    title: 'Writing to Prove',
    icon: Award,
    paragraphs: [
      'Case studies and customer-focused content need evidence.',
      'Specific problems, real processes, verified outcomes, and approved customer statements are more useful than vague claims about being the best.',
    ],
  },
  {
    title: 'Writing to Support Action',
    icon: ArrowRightCircle,
    paragraphs: [
      'Some content exists to move the reader into the next stage of the customer journey.',
      'That could mean reading another article, viewing a product, requesting a quote, booking a consultation, downloading a resource, or contacting your team.',
      "The CTA should match the reader's context rather than being added as an afterthought.",
    ],
  },
]

export default function ContentJobs() {
  return (
    <section
      id="content-jobs"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Different Content Has Different Jobs
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Treating every piece of writing the same way creates predictable problems. A blog should not read like a sales page. A product description should not become a long editorial. A landing page should not bury its offer under unnecessary information.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, idx) => {
            const Icon = job.icon
            return (
              <article
                key={job.title}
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
                    {job.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {job.paragraphs.map((p) => (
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
