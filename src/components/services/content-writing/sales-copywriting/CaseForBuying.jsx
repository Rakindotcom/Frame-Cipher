'use client'

import React from 'react'
import { HelpCircle, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const buyerQuestions = [
  'Is this actually relevant to me?',
  'Does this solve the problem I have?',
  'Why does this solution make sense?',
  'Why should I believe these claims?',
  'What makes this offer different?',
  'What happens if I have concerns?',
  'What exactly am I being offered?',
  'What should I do next?',
]

export default function CaseForBuying() {
  return (
    <section
      id="case-for-buying"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Sales Copy Built Around the Case for Buying
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                Effective sales copy does not depend on hype.
              </p>
              <p>
                Our approach starts with the questions a serious prospect is already asking. We research the audience, clarify the offer, identify the strongest proof, map objections, and structure the argument before writing the final copy.
              </p>
              <p className="text-zinc-300">
                The result is sales messaging built around a reasoned case for action, not a collection of aggressive phrases.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary">
                Discuss Your Sales Copy Project
              </PosterButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <HelpCircle className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">8 Buyer Questions</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                Questions a serious prospect is already asking:
              </h3>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6">
                {buyerQuestions.map((q) => (
                  <li key={q} className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                    <span className="leading-snug">{q}</span>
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
