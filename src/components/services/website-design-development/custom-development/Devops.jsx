'use client'

import React from 'react'
import { Check, Terminal } from 'lucide-react'

const devopsAreas = [
  'Production environment setup',
  'Hosting configuration',
  'Environment variables',
  'Preview environments',
  'CI/CD workflows',
  'Deployment configuration',
  'Error monitoring',
  'Performance monitoring',
  'Application analytics',
  'Production troubleshooting',
  'Release and rollback planning',
]

export default function Devops() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Next.js Deployment, Monitoring &amp; DevOps.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A completed codebase still needs a reliable path to production. Depending on the project, deployment support can include:
          </p>
        </div>

        {/* Modality B Container Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 transition-colors duration-200 hover:border-white/[0.16] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <Terminal className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
              Deployment &amp; Infrastructure Scope
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {devopsAreas.map((dev, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-sm font-normal text-zinc-200 leading-snug">{dev}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              The deployment approach is selected around the application&apos;s architecture, traffic, integrations, operational requirements, and future growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
