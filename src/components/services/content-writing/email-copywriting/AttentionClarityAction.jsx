'use client'

import React from 'react'
import { Mail, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const anatomy = [
  'Subject line',
  'Preview text',
  'Opening',
  'Core message',
  'Offer or value',
  'Supporting proof',
  'Call to action',
  'Sequence context',
]

export default function AttentionClarityAction() {
  return (
    <section
      id="attention-clarity-action"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Email Copy Built for Attention, Clarity, and Action
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A good email does more than sound persuasive. It needs to make sense in the inbox, give the reader a reason to continue, communicate one clear message, and make the next step obvious.
              </p>
              <p>
                We also consider what happens before and after the individual email. A welcome email should prepare the reader for what comes next. A nurture email should build on what came before. A promotional email should make the offer clear without burying the action under unnecessary copy.
              </p>
              <p className="text-zinc-300">
                The result is email writing built around the customer journey rather than isolated sends.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your Email Copy Project
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Mail className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">8 Core Elements</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                That means looking at the entire message:
              </h3>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-white/[0.06] pt-6">
                {anatomy.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
