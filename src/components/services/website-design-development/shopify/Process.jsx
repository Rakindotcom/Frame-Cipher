'use client'

import React from 'react'
import {
  MessagesSquare,
  Compass,
  LayoutGrid,
  Code,
  Database,
  ShieldCheck,
  Rocket,
  LifeBuoy,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Initial Consultation',
    description: 'We review your catalog, brand, customer journey, existing store, integrations, payment requirements, target markets, and future plans. We also confirm whether Shopify is the right platform before development begins.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Strategy & Architecture Planning',
    description: 'We define the store structure, collection architecture, app requirements, integrations, payment setup, content requirements, and technical scope.',
  },
  {
    number: '03',
    icon: LayoutGrid,
    title: 'UX & Storefront Design',
    description: 'We plan navigation, product experiences, collection pages, mobile layouts, calls to action, and conversion paths around how customers actually shop.',
  },
  {
    number: '04',
    icon: Code,
    title: 'Shopify Development',
    description: 'We develop the theme, Online Store 2.0 sections, product and collection templates, integrations, apps, custom functionality, and other agreed features.',
  },
  {
    number: '05',
    icon: Database,
    title: 'Data & Integration Setup',
    description: 'We configure products, collections, payment options, apps, analytics, shipping, customer data, and external integrations according to the project scope.',
  },
  {
    number: '06',
    icon: ShieldCheck,
    title: 'Quality, Performance & Checkout Testing',
    description: 'We test responsive layouts, storefront functionality, forms, checkout journeys, integrations, performance, and important user flows across supported devices and browsers.',
  },
  {
    number: '07',
    icon: Rocket,
    title: 'Launch & Handoff',
    description: 'We complete final launch checks, confirm the required store functionality, provide the agreed access, and guide your team through routine store management.',
  },
  {
    number: '08',
    icon: LifeBuoy,
    title: 'Ongoing Support & Growth',
    description: 'We monitor live conversions, provide routine app & theme maintenance, and optimize merchandising flows as your sales volume scales.',
  },
]

export default function Process() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Shopify Development Process.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We keep the process structured so the storefront is built around how your business actually operates.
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
