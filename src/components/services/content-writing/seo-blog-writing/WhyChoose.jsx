'use client'

import React from 'react'
import {
  Users,
  Layers,
  Target,
  ShieldCheck,
  RefreshCw,
  Globe,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const reasons = [
  {
    title: 'One In-House Team',
    icon: Users,
    paragraphs: [
      'Content, SEO, website, and digital marketing work can be coordinated through one in-house team.',
      'This reduces the need to manage separate providers when a content project also involves SEO strategy, website implementation, or broader digital marketing work.',
    ],
  },
  {
    title: 'SEO and Content Work Together',
    icon: Layers,
    paragraphs: [
      'Our writers do not have to work completely separately from the SEO requirements of the website.',
      'Research, content structure, internal linking, search intent, and wider site architecture can be considered together.',
    ],
  },
  {
    title: 'Strategy Before Writing',
    icon: Target,
    paragraphs: [
      'We do not treat every article as a fixed word-count assignment.',
      'We first determine what the content needs to accomplish, who it is for, what search it should address, and where it fits within the wider website.',
    ],
  },
  {
    title: 'Human Review',
    icon: ShieldCheck,
    paragraphs: [
      'Content is reviewed for clarity, structure, relevance, brand voice, and alignment with the agreed brief before final delivery.',
      'Where specialist knowledge is required, client input and subject-matter expertise can be incorporated rather than relying on unsupported assumptions.',
    ],
  },
  {
    title: 'Content Refresh Support',
    icon: RefreshCw,
    paragraphs: [
      'Publishing is not necessarily the end of the content lifecycle.',
      'We can review existing content and recommend updates when information, search intent, competition, or business priorities change.',
    ],
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    paragraphs: [
      'Framecipher is based in Dhaka and supports businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
      'Where relevant, research can consider local terminology, audience expectations, language, and market-specific search behavior.',
    ],
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Choose Framecipher for SEO &amp; Blog Writing
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Talk to Our Content Team
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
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
