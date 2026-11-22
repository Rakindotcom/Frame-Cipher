'use client'

import React from 'react'
import { Code, Palette, Server, Database, CreditCard, Cloud } from 'lucide-react'

const techStack = [
  {
    icon: Code,
    category: 'Frontend',
    desc: "Next.js, React, TypeScript, and the frontend technologies selected for the project's requirements.",
  },
  {
    icon: Palette,
    category: 'UI & Design Systems',
    desc: 'Reusable interface components, responsive systems, and the styling approach appropriate for the application.',
  },
  {
    icon: Server,
    category: 'Backend & APIs',
    desc: 'Application logic, APIs, databases, authentication, and integrations based on the system architecture.',
  },
  {
    icon: Database,
    category: 'Data & CMS',
    desc: "The database and content management approach selected around the application's data model and editorial workflow.",
  },
  {
    icon: CreditCard,
    category: 'Payments & Integrations',
    desc: 'Payment services, CRM systems, ERP platforms, external APIs, and other business tools where required.',
  },
  {
    icon: Cloud,
    category: 'Deployment & Infrastructure',
    desc: "Hosting, deployment, monitoring, and infrastructure configured according to the application's operational requirements.",
  },
]

export default function TechStack() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our Next.js Technology Stack.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            We choose the technology stack around the project rather than forcing every application into the same setup. The final stack is confirmed during technical discovery and architecture planning.
          </p>
        </div>

        {/* 6 Modality B Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {tech.category}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {tech.desc}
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
