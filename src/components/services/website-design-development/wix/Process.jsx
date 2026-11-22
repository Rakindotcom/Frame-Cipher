'use client'

import React from 'react'
import { FileSearch, Layers, Layout, Code2, Gauge, CheckCircle2, Rocket, ShieldCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: FileSearch,
    title: 'Discovery & Requirements',
    description: 'We review your business, audience, goals, content, functionality, integrations, and preferred editing experience.',
  },
  {
    number: '02',
    icon: Layers,
    title: 'Platform & Architecture Planning',
    description: 'We confirm whether standard Wix or Wix Studio is the right fit and define the sitemap, content structure, technical scope, and required functionality.',
  },
  {
    number: '03',
    icon: Layout,
    title: 'UX & Visual Design',
    description: 'We plan the user journey, page layouts, visual hierarchy, calls to action, and responsive experience around your brand.',
  },
  {
    number: '04',
    icon: Code2,
    title: 'Wix Development',
    description: 'We build the website, connect CMS content, configure apps, implement integrations, and add custom functionality where required.',
  },
  {
    number: '05',
    icon: Gauge,
    title: 'SEO, Performance & Testing',
    description: 'We review metadata, page structure, forms, integrations, responsiveness, performance, analytics, and key user flows across devices.',
  },
  {
    number: '06',
    icon: CheckCircle2,
    title: 'Client Review & Revisions',
    description: 'You review the agreed project scope at defined checkpoints so we can refine the website before launch.',
  },
  {
    number: '07',
    icon: Rocket,
    title: 'Launch & Handover',
    description: 'We connect the final setup, complete launch checks, and provide the agreed Wix access and basic editor guidance.',
  },
  {
    number: '08',
    icon: ShieldCheck,
    title: 'Post-Launch Support & Guidance',
    description: 'We provide post-launch stability monitoring, answer team questions, and assist with future site improvements.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Wix Development Process.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We keep the process structured so the project stays clear from the first conversation to launch.
          </p>
        </div>

        {/* 8 Modality B Process Step Cards (Symmetrical 2x4 Grid) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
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
                  <h3 className="mt-5 font-heading text-lg md:text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
