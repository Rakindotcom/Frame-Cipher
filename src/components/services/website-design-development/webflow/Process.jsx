'use client'

import React from 'react'
import {
  MessagesSquare,
  Database,
  LayoutGrid,
  Code,
  Gauge,
  CircleCheck,
  Rocket,
  ShieldCheck,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Initial Consultation',
    description: 'We review your brand, audience, existing website, content structure, integrations, goals, and how your team plans to manage the site after launch.',
  },
  {
    number: '02',
    icon: Database,
    title: 'Content & CMS Planning',
    description: 'We define Collections, fields, relationships, reusable components, content requirements, and the publishing workflow.',
  },
  {
    number: '03',
    icon: LayoutGrid,
    title: 'UX & Visual Design',
    description: 'We plan page hierarchy, responsive layouts, visual systems, interactions, and conversion paths before final development.',
  },
  {
    number: '04',
    icon: Code,
    title: 'Webflow Development',
    description: 'We build the approved design in Webflow, connect CMS content, implement components, configure interactions, and add agreed integrations or custom code.',
  },
  {
    number: '05',
    icon: Gauge,
    title: 'SEO, Accessibility & Performance QA',
    description: 'We review metadata, links, redirects, responsive behavior, forms, interactions, page performance, accessibility, and other agreed technical requirements.',
  },
  {
    number: '06',
    icon: CircleCheck,
    title: 'Client Review & Revisions',
    description: 'You review the project at defined checkpoints so major design, CMS, and functionality decisions are addressed before launch.',
  },
  {
    number: '07',
    icon: Rocket,
    title: 'Launch & CMS Handoff',
    description: 'We complete final launch checks, publish the website, provide the agreed access and documentation, and train your team on routine CMS management.',
  },
  {
    number: '08',
    icon: ShieldCheck,
    title: 'Ongoing Support & Optimization',
    description: 'We provide post-launch monitoring, routine CMS guidance, workflow improvements, and technical support as your marketing operations expand.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Webflow Development Process.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We structure the process around getting the content model and design system right before the final build is locked in.
          </p>
        </div>

        {/* 8 Modality B Process Step Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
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
