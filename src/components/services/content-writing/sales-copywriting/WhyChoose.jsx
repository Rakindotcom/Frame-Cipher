'use client'

import React from 'react'
import {
  Target,
  Users,
  MessageSquare,
  ShieldCheck,
  Layers,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    title: 'Strategy Before Writing',
    icon: Target,
    desc: 'We define the argument before trying to make individual sentences persuasive.',
  },
  {
    title: 'One In-House Team',
    icon: Users,
    desc: 'Strategy, content, design, development, and marketing capabilities can work together when the project requires more than copy alone.',
  },
  {
    title: 'Buyer-Focused Messaging',
    icon: MessageSquare,
    desc: "The copy is built around the buyer's situation, questions, objections, and decision criteria.",
  },
  {
    title: 'Proof Before Hype',
    icon: ShieldCheck,
    desc: 'Real evidence is more useful than adjectives. We work with the proof you can actually support.',
  },
  {
    title: 'Format-Specific Execution',
    icon: Layers,
    desc: 'A sales page should not read like a proposal. A pitch deck should not read like a blog post. A VSL script should not sound like website copy. We adapt the underlying argument to the format.',
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    desc: 'We work with businesses in Bangladesh and clients across international markets, adapting language and buying context rather than treating every audience identically.',
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher
          </h2>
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

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
