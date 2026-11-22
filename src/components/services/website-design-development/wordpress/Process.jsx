'use client'

import React from 'react'
import { MessagesSquare, Compass, Code2, ShieldCheck, Layers, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Initial Consultation',
    description: 'We learn about your business, audience, content needs, current website, and the functionality your WordPress site requires.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Strategy & Architecture Planning',
    description: 'We define the site structure, content hierarchy, theme approach, plugin requirements, integrations, and technical scope before development begins.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Design & Development',
    description: 'We create the approved design and build the WordPress website, including theme development, page-builder setup, custom functionality, plugin configuration, and integrations where required.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Security & Performance Testing',
    description: 'We review security settings, responsive behavior, functionality, loading performance, forms, integrations, and browser compatibility before launch.',
  },
  {
    number: '05',
    icon: Layers,
    title: 'Content Integration & Review',
    description: 'We add or organize the agreed content and give you review checkpoints so you can confirm the design, functionality, and page structure before launch.',
  },
  {
    number: '06',
    icon: Rocket,
    title: 'Launch & Editorial Handover',
    description: 'We publish the website, complete final checks, provide agreed access, and guide your team through routine content management and supported WordPress features.',
  },
]

export default function Process() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Left-Aligned Header Block */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our WordPress Development Process.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300">
            We follow a clear process from initial consultation to launch and editorial handover. The exact workflow depends on your website type, functionality, content requirements, and project scope.
          </p>
        </div>

        {/* 6 Step Cards with Watermark Numerals & Modality B Grids */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300 font-normal">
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
