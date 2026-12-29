'use client'

import React from 'react'
import { PenTool, Code2, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const copyFocus = [
  'Messaging',
  'Offer positioning',
  'Headlines',
  'Benefits',
  'Objections',
  'Proof',
  'CTA language',
  'Content structure',
  'Message match',
]

const designFocus = [
  'Visual design',
  'Responsive implementation',
  'Page speed',
  'Forms',
  'Tracking',
  'Integrations',
  'Technical implementation',
  'UX',
  'Deployment',
]

export default function VsDesign() {
  return (
    <section
      id="vs-design"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Landing Page Copywriting vs. Landing Page Design &amp; Development
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Copy and development solve different parts of the same conversion problem. If you need both, Framecipher can coordinate copywriting with landing page design and development through one in-house team.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/services/website-development/landing-page-development" variant="outline">
              Explore Landing Page Development
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <PenTool
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Landing Page Copywriting focuses on:
            </h3>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
              {copyFocus.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Code2
                className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Landing Page Design &amp; Development focuses on:
            </h3>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
              {designFocus.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
