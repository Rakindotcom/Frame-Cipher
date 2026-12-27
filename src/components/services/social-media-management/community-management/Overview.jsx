'use client'

import React from 'react'
import { MessageSquare, ShieldCheck, ArrowUpRight, Lightbulb } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const priorities = [
  {
    icon: MessageSquare,
    title: 'Responsive communication',
    body: 'Customers should not have to repeatedly ask for an answer.',
  },
  {
    icon: ShieldCheck,
    title: 'Consistent brand voice',
    body: 'Responses should sound like your business across every platform.',
  },
  {
    icon: ArrowUpRight,
    title: 'Clear escalation',
    body: 'Complex or sensitive issues should reach the right person quickly.',
  },
  {
    icon: Lightbulb,
    title: 'Useful community insight',
    body: 'Recurring questions and feedback can inform content, customer experience, and marketing decisions.',
  },
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Community Management Built Around Customer Response &amp; Brand Trust
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Community management is more than replying to comments. It is the ongoing work of listening to your audience, answering questions, handling feedback, identifying issues, protecting your brand voice, and knowing when a conversation needs to move to your internal team.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              The goal is not to reply to everything with the same template. The goal is to respond appropriately, consistently, and with enough context to be useful.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Community Management Needs
            </PosterButton>
          </div>
        </div>

        {/* 4 Priorities Modality B Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {priorities.map((item, index) => {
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
                      0{index + 1}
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
