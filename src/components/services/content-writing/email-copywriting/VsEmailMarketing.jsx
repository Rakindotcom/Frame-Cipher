'use client'

import React from 'react'
import { PenTool, Settings2, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const copywritingFocus = [
  'Subject lines',
  'Preview text',
  'Body copy',
  'Offers',
  'CTAs',
  'Sequence messaging',
  'Brand voice',
  'Audience-specific communication',
]

const marketingFocus = [
  'Platform setup',
  'Automation implementation',
  'Segmentation setup',
  'Scheduling',
  'Campaign deployment',
  'List management',
  'Deliverability management',
  'Reporting',
  'Ongoing campaign management',
]

export default function VsEmailMarketing() {
  return (
    <section
      id="vs-email-marketing"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Email Copywriting vs Email Marketing
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Email copywriting and email marketing work together, but they are not the same service. Framecipher&apos;s email copywriting service focuses primarily on the strategy and writing of the email communication.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Talk to Our Content Team
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <PenTool className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.9} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Email Copywriting focuses on the message:
            </h3>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
              {copywritingFocus.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]">
            <div className="flex items-center justify-between">
              <Settings2 className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.9} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums">02</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Email Marketing Management can include:
            </h3>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/[0.06] pt-5">
              {marketingFocus.map((item) => (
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
