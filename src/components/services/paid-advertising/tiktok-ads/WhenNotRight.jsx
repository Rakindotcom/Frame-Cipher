'use client'

import React from 'react'
import { AlertTriangle, XCircle } from 'lucide-react'

const reasonsNotRight = [
  'The target audience has virtually no active user presence on TikTok.',
  'The product or service has little visual, demonstrative, or narrative appeal.',
  'The destination landing page, pricing, or checkout offer is not conversion-ready.',
  'The business cannot support ongoing creative production and video testing.',
  'The target market has restricted TikTok advertising or commerce functionality.',
  'The sales cycle requires high-intent search (where Google Search Ads excels).',
  'There is insufficient monthly budget to support statistically valid creative testing.',
]

export default function WhenNotRight() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="mb-5 flex items-start gap-3.5">
            <AlertTriangle
              className="mt-1 h-7 w-7 shrink-0 text-purple-600"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.08] tracking-tight text-white">
              When TikTok Ads May Not Be Your Primary Channel
            </h2>
          </div>

          <p className="mb-8 max-w-3xl text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            TikTok is not automatically the right primary paid channel for every business model. In these scenarios, another acquisition channel (such as Google Ads or LinkedIn Ads) may deserve priority:
          </p>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/[0.06] pt-6 md:grid-cols-2">
            {reasonsNotRight.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" aria-hidden="true" />
                <span className="text-sm text-zinc-300 leading-relaxed">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
