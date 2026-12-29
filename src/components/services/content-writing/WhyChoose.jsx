'use client'

import React from 'react'
import {
  Users,
  Layers,
  Target,
  BookOpen,
  Globe,
  ShieldCheck,
} from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const reasons = [
  {
    title: 'One In-House Team',
    icon: Users,
    paragraphs: [
      'Content is handled by an in-house team rather than being passed between an unknown chain of external writers.',
      'This makes coordination easier when a project also involves SEO, website design, development, paid advertising, or other marketing work.',
    ],
  },
  {
    title: 'Content Connected to SEO, Design & Development',
    icon: Layers,
    paragraphs: [
      'A service page should make sense with its design. An SEO article should fit the site’s information architecture. A landing page should work with the campaign sending traffic to it.',
      'Because Framecipher also works across SEO, websites, advertising, and digital marketing, content can be developed with those surrounding requirements in mind.',
    ],
  },
  {
    title: 'Strategy Before Writing',
    icon: Target,
    paragraphs: [
      'We do not start every project by asking, "How many words do you need?"',
      'We first ask what the content needs to accomplish, who it needs to reach, and where it fits within the wider customer journey.',
    ],
  },
  {
    title: 'Brand Voice Consistency',
    icon: BookOpen,
    paragraphs: [
      'Your website should not sound like five different writers produced five different pages.',
      'We review existing content, references, brand guidelines, terminology, and feedback to keep the writing consistent across an engagement.',
    ],
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    paragraphs: [
      'Framecipher is based in Dhaka and supports businesses in Bangladesh as well as international markets, including the US, UK, Australia, Canada, and UAE.',
      'Content is adapted to the intended audience rather than treating every market as identical.',
    ],
  },
  {
    title: 'Human Review & Client Approval',
    icon: ShieldCheck,
    paragraphs: [
      'Content goes through review before final delivery, and client feedback is incorporated within the agreed project scope.',
      'Where the subject requires specialist expertise or factual verification, we also rely on information and approvals provided by the client rather than inventing expertise or claims.',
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
              Why Choose Framecipher for Content Writing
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
