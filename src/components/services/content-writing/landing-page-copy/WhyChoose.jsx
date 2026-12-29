'use client'

import React from 'react'
import {
  Target,
  Users,
  Megaphone,
  Layers,
  ShieldCheck,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    title: 'Strategy Before Writing',
    icon: Target,
    desc: 'We do not start with random headlines. We first understand the offer, audience, traffic source, and desired action.',
  },
  {
    title: 'One In-House Team',
    icon: Users,
    desc: 'Content can work alongside paid advertising, SEO, design, development, and other digital services within the same team.',
  },
  {
    title: 'Copy and Paid Media Can Work Together',
    icon: Megaphone,
    desc: 'When the same campaign strategy informs both the ad and landing page, message consistency becomes easier to maintain.',
  },
  {
    title: 'Copy, SEO, Design & Development Can Work Together',
    icon: Layers,
    desc: 'Your copy can be prepared with the final page experience in mind rather than being delivered as disconnected text.',
  },
  {
    title: 'Human Review & Collaboration',
    icon: ShieldCheck,
    desc: 'Every project goes through review for clarity, accuracy, consistency, structure, and alignment with the agreed brief.',
  },
  {
    title: 'Bangladesh & International Market Experience',
    icon: Globe,
    desc: 'We write for businesses targeting Bangladesh as well as international markets such as the US, UK, Australia, Canada, and UAE.',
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
