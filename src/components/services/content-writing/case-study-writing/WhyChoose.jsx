'use client'

import React from 'react'
import { Search, Users, BarChart3, Globe } from 'lucide-react'

const reasons = [
  {
    num: '01',
    icon: Search,
    title: 'Research Before Writing',
    description:
      'We do not start by filling a template. We start by understanding the customer, the problem, the engagement, and the available evidence.',
  },
  {
    num: '02',
    icon: Users,
    title: 'One In-House Team',
    description:
      'Research, interviews, writing, editing, and coordination stay within one team. That keeps the story consistent from the first interview through final delivery.',
  },
  {
    num: '03',
    icon: BarChart3,
    title: 'Data-First Storytelling',
    description:
      'Good storytelling does not require exaggeration. We use real metrics, customer language, project details, and relevant context to make the story compelling.',
  },
  {
    num: '04',
    icon: Globe,
    title: 'Bangladesh & International Experience',
    description:
      'Framecipher is based in Dhaka and works with businesses in Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE. We also account for communication preferences and interview coordination across different markets. For Bangladesh-based projects, interviews can be conducted in the language the customer is most comfortable using when appropriate.',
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
            Why Choose Framecipher for Case Study Writing
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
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
