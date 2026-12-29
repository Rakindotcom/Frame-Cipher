'use client'

import React from 'react'
import { Users, Search, Layers, Globe, Sliders } from 'lucide-react'

const reasons = [
  {
    num: '01',
    icon: Users,
    title: 'One In-House Team',
    description:
      'Strategy and execution can stay connected within one team. That means the strategy is developed with practical production constraints in mind rather than as a document that looks good but is difficult to execute.',
  },
  {
    num: '02',
    icon: Search,
    title: 'Audit Before Planning',
    description:
      'We do not start with a random list of blog topics. We first examine what exists, what is working, what is missing, and what deserves attention.',
  },
  {
    num: '03',
    icon: Layers,
    title: 'Strategy Connected to Execution',
    description:
      'Our content strategy can connect directly with content writing, SEO, website content, landing pages, case studies, email content, and other content services. This helps reduce the gap between strategic planning and actual production.',
  },
  {
    num: '04',
    icon: Globe,
    title: 'Bangladesh & International Market Experience',
    description:
      'Framecipher is based in Dhaka and works with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE. The strategy can account for different markets, audiences, competitive environments, and available resources.',
  },
  {
    num: '05',
    icon: Sliders,
    title: 'Strategy Built Around Real Business Constraints',
    description:
      'A strategy is only useful when it can be executed. We consider your team capacity, production resources, approval process, business priorities, and publishing requirements when building the plan.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher for Content Strategy
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.num}
                className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
