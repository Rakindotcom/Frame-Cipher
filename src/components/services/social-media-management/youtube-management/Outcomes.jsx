'use client'

import React from 'react'
import {
  Compass,
  ShieldCheck,
  Globe,
  Target,
  PlayCircle,
  Award,
  ShoppingBag,
} from 'lucide-react'

const outcomes = [
  {
    icon: Compass,
    title: 'Increase Brand Discovery',
    body: 'Reach people who are actively searching for information, exploring topics, or discovering new creators and brands.',
  },
  {
    icon: ShieldCheck,
    title: 'Build Audience Trust',
    body: 'Useful educational content gives potential customers an opportunity to understand your expertise before they contact or buy from you.',
  },
  {
    icon: Globe,
    title: 'Generate Website Traffic',
    body: 'Relevant videos can direct interested viewers toward your website, landing pages, product pages, resources, or other destinations.',
  },
  {
    icon: Target,
    title: 'Support Lead Generation',
    body: 'Educational and problem-solving videos can help potential customers understand your service before submitting an inquiry.',
  },
  {
    icon: PlayCircle,
    title: 'Showcase Products & Services',
    body: 'Demonstrations, tutorials, product explanations, comparisons, and customer-focused videos can make complex offerings easier to understand.',
  },
  {
    icon: Award,
    title: 'Strengthen Expertise & Authority',
    body: 'Consistent, useful content can help your business communicate expertise in a more detailed format than a short social post allows.',
  },
  {
    icon: ShoppingBag,
    title: 'Support Ecommerce Discovery',
    body: 'Product-focused YouTube content can help shoppers discover products, understand their benefits, compare options, and move toward purchase.',
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What YouTube Management Can Help Your Business Achieve
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            YouTube can support different business objectives depending on your market, audience, content, and conversion system.
          </p>
        </div>

        {/* Modality B Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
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
