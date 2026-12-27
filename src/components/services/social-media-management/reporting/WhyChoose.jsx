'use client'

import React from 'react'
import {
  Users,
  BarChart3,
  AlertCircle,
  Target,
  Lightbulb,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    title: 'One In-House Team',
    icon: Users,
    paragraphs: [
      'Reporting can be connected with the same broader team handling content, social media, community management, and strategy where those services are included.',
      'That provides more context when interpreting performance.',
    ],
  },
  {
    title: 'Context Behind the Numbers',
    icon: BarChart3,
    paragraphs: [
      'We focus on what the numbers mean for your business rather than simply presenting a larger collection of charts.',
    ],
  },
  {
    title: "We Report What Didn't Work",
    icon: AlertCircle,
    paragraphs: [
      'Underperforming content is part of the learning process.',
      'Our reporting should identify weak results as well as strong ones.',
    ],
  },
  {
    title: 'Business-Focused KPI Selection',
    icon: Target,
    paragraphs: [
      'Not every business needs the same metrics.',
      'We build the reporting framework around your objectives, available data, and measurement requirements.',
    ],
  },
  {
    title: 'Actionable Recommendations',
    icon: Lightbulb,
    paragraphs: [
      'Every report should provide a practical direction for the next planning cycle.',
    ],
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    paragraphs: [
      'Framecipher is based in Dhaka and supports businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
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
