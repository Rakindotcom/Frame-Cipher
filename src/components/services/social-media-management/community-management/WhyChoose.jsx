'use client'

import React from 'react'
import {
  Users,
  MessageCircle,
  GitBranch,
  Layers,
  Globe,
  FileBarChart2,
} from 'lucide-react'

const reasons = [
  {
    title: 'One In-House Team',
    icon: Users,
    paragraphs: [
      'Your community management works within the same broader marketing environment as your content and social strategy.',
      'That makes it easier to maintain context and consistent brand communication.',
    ],
  },
  {
    title: 'Response With Context, Not Templates',
    icon: MessageCircle,
    paragraphs: [
      'Templates can help with repetitive questions, but not every customer interaction deserves the same answer.',
      'We use approved guidance while adapting responses to the actual conversation.',
    ],
  },
  {
    title: 'Clear Escalation Process',
    icon: GitBranch,
    paragraphs: [
      "When an issue requires your team's authority or information, it should reach the right person instead of receiving an inaccurate answer.",
    ],
  },
  {
    title: 'Platform-Specific Community Management',
    icon: Layers,
    paragraphs: [
      'Facebook, Instagram, LinkedIn, TikTok, and YouTube each create different types of audience interactions.',
      'Our workflow adapts to the platform instead of treating every channel as one inbox.',
    ],
  },
  {
    title: 'Bangladesh & International Experience',
    icon: Globe,
    paragraphs: [
      'Framecipher is based in Dhaka and works with businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
    ],
  },
  {
    title: 'Transparent Reporting',
    icon: FileBarChart2,
    paragraphs: [
      'You should be able to see what is happening inside your community management workflow.',
      'We report on agreed metrics and surface important feedback, issues, and recommendations.',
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
