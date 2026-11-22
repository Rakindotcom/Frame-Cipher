'use client'

import React from 'react'
import {
  MessagesSquare,
  CircleCheck,
  Compass,
  LayoutGrid,
  Code,
  ShieldCheck,
  Rocket,
  LifeBuoy,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Discovery & Requirements',
    description: 'We understand your business model, users, workflows, existing systems, technical requirements, integrations, and project goals.',
  },
  {
    number: '02',
    icon: CircleCheck,
    title: 'Technical Assessment',
    description: 'We determine whether Next.js and custom development are actually appropriate and define the major technical requirements.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Architecture & UX Planning',
    description: 'We map user flows, system architecture, data structures, integrations, application components, and key technical dependencies.',
  },
  {
    number: '04',
    icon: LayoutGrid,
    title: 'UI/UX Design',
    description: 'We design the interface and reusable components around actual application workflows and user requirements.',
  },
  {
    number: '05',
    icon: Code,
    title: 'Development & Integration',
    description: 'We build the frontend, backend, database connections, APIs, authentication, integrations, and custom functionality.',
  },
  {
    number: '06',
    icon: ShieldCheck,
    title: 'Testing & Optimization',
    description: 'We test functionality, responsiveness, security, performance, accessibility, and critical user workflows.',
  },
  {
    number: '07',
    icon: Rocket,
    title: 'Deployment & Launch',
    description: 'We prepare the production environment, deploy the application, complete final checks, and monitor the launch.',
  },
  {
    number: '08',
    icon: LifeBuoy,
    title: 'Handover & Ongoing Development',
    description: 'We provide the agreed access, documentation, and guidance, with ongoing development available for future improvements.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js Development Process.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Our process is designed to reduce uncertainty before expensive development decisions are made.
          </p>
        </div>

        {/* 8 Modality B Steps Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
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
