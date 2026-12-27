'use client'

import React from 'react'
import { MessageSquare, Headphones, Layers, ArrowRight } from 'lucide-react'

const roles = [
  {
    title: 'Community Management',
    icon: MessageSquare,
    desc: 'Community management focuses on social interactions, audience engagement, moderation, public feedback, DMs, reviews, listening, and first-line response.',
  },
  {
    title: 'Customer Support',
    icon: Headphones,
    desc: 'Customer support handles deeper issues that may require order access, account information, refunds, technical investigation, operational decisions, or specialized assistance.',
  },
  {
    title: 'Social Media Management',
    icon: Layers,
    desc: 'Social media management is broader. It can include strategy, content planning, content production, publishing, community management, reporting, and platform optimization.',
  },
]

const workflowSteps = [
  'Content',
  'Audience Interaction',
  'Community Response',
  'Escalation',
  'Customer Resolution',
  'Feedback',
  'Future Content',
]

export default function VsSupport() {
  return (
    <section
      id="vs-support"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Community Management vs. Customer Support vs. Social Media Management
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            These services overlap, but they are not the same.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {roles.map((role, idx) => {
            const Icon = role.icon
            return (
              <article
                key={role.title}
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
                    {role.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {role.desc}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
          <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
            How They Work Together
          </h3>
          <p className="mt-2.5 text-sm sm:text-base font-normal text-zinc-300">
            A practical workflow can look like:
          </p>

          <ol className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
            {workflowSteps.map((step, idx) => (
              <li key={step} className="flex items-center gap-2 sm:gap-2.5">
                <span className="rounded-lg border border-white/[0.08] bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-200">
                  {step}
                </span>
                {idx < workflowSteps.length - 1 && (
                  <ArrowRight
                    className="h-3.5 w-3.5 text-purple-500 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>

          <p className="mt-5 text-sm sm:text-base font-normal leading-relaxed text-zinc-200">
            Community management connects the public-facing conversation with the wider marketing and customer experience system.
          </p>
        </div>
      </div>
    </section>
  )
}
