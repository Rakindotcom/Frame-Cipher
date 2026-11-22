'use client'

import React from 'react'
import { MessagesSquare, Compass, LayoutGrid, Code, Database, ShieldCheck, Rocket, LifeBuoy } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Initial Consultation',
    description: 'We review your business model, catalog size, B2B or B2C requirements, existing systems, integrations, operational workflow, and future plans. We also assess whether Magento is actually the right platform for the project.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Strategy & Architecture Planning',
    description: 'We define the catalog structure, Magento edition, store setup, customer groups, integration requirements, technical architecture, and project scope.',
  },
  {
    number: '03',
    icon: LayoutGrid,
    title: 'UX & Storefront Design',
    description: 'We plan navigation, category structures, product experiences, checkout flows, mobile layouts, and calls to action around how customers actually shop.',
  },
  {
    number: '04',
    icon: Code,
    title: 'Magento Development',
    description: 'We build the storefront, catalog architecture, custom modules, integrations, payment workflows, and other agreed functionality.',
  },
  {
    number: '05',
    icon: Database,
    title: 'Integration & Data Setup',
    description: 'We connect approved systems and prepare product, customer, inventory, pricing, and other required data according to the project scope.',
  },
  {
    number: '06',
    icon: ShieldCheck,
    title: 'Quality, Security & Load Testing',
    description: 'We test functionality, integrations, responsiveness, security-related configuration, checkout journeys, and performance under expected workload conditions.',
  },
  {
    number: '07',
    icon: Rocket,
    title: 'Launch & Handoff',
    description: 'We complete the final launch checks, verify critical integrations and purchase flows, and provide the agreed access and guidance for ongoing store management.',
  },
  {
    number: '08',
    icon: LifeBuoy,
    title: 'Ongoing SLA Support & Optimization',
    description: 'We provide dedicated monitoring, security patch deployment, server optimization, and continuous feature development under agreed SLA terms.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Magento Development Process.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We keep the process structured so the technical foundation is clear before development becomes expensive to change.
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
