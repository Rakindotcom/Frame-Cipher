'use client'

import React from 'react'
import { Check, Target } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const keyAlignments = [
  'Customer need behind the conversation',
  'Conversational context and intent signals',
  'Focused ad-group structure and context hints',
  'High-clarity ad creative and value propositions',
  'Landing-page message and conversion alignment',
  'Accurate conversion tracking and attribution',
]

const focusPoints = [
  'Relevance',
  'Measurement',
  'Controlled testing',
  'Ongoing optimization',
]

export default function Overview() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            ChatGPT Ads Built for High-Intent AI Conversations.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Traditional advertising often starts with a keyword, audience, or placement. ChatGPT Ads start with a conversation.
          </p>
        </div>

        {/* 2-Column Split: Editorial Narrative vs. Campaign Alignment Ledger */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative Copy */}
          <div className="space-y-6 text-base sm:text-lg font-normal leading-relaxed text-zinc-300 lg:col-span-7">
            <p>
              People use ChatGPT to research products, compare services, evaluate alternatives, solve problems, and decide what to do next. That creates a different advertising environment where relevance depends on conversational context as well as campaign settings and ad information.
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              OpenAI says ChatGPT Ads can consider the context and intent of the current conversation, the ad&rsquo;s landing page, title and copy, advertiser-provided context hints, and, where applicable, selected signals from a user&rsquo;s broader ChatGPT experience. That makes campaign structure especially important.
            </p>
            <p className="text-sm sm:text-base text-zinc-400">
              Framecipher builds ChatGPT advertising campaigns around the customer need behind the conversation. We align campaign objectives, ad groups, context hints, creative, landing pages, and conversion goals so each campaign has a clear commercial purpose. Whether you are launching your first ChatGPT Ads test or adding the channel to an existing paid media strategy, our focus stays on relevance, measurement, controlled testing, and ongoing optimization.
            </p>

            {/* Focus Checklist */}
            <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {focusPoints.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm font-normal text-zinc-200"
                >
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Architectural Surface Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:col-span-5 space-y-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <Target className="h-7 w-7 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                06 Alignments
              </span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              What We Align in Every Campaign:
            </h3>
            <ul className="divide-y divide-white/[0.06]">
              {keyAlignments.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0 text-sm text-zinc-200"
                >
                  <span className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                Request a Consultation &rarr;
              </PosterButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
