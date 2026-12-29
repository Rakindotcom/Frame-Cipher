'use client'

import React from 'react'
import { Link2, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const sources = [
  'Google Ads copy',
  'Meta Ads copy',
  'LinkedIn Ads copy',
  'TikTok Ads copy',
  'Email campaigns',
  'Promotional messages',
  'Social posts',
  'Referral sources',
  'Search intent',
]

export default function MessageMatch() {
  return (
    <section
      id="message-match"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Message Match: Connecting Your Ads to Your Landing Page
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              <p className="text-white font-medium">
                A landing page should continue the conversation started by the campaign.
              </p>
              <p>
                For example, if an advertisement promotes a specific service package, the landing page should immediately confirm that offer rather than sending the visitor through generic company messaging first.
              </p>
              <p className="text-zinc-300">
                This allows the page to continue the visitor&apos;s journey instead of making them reconstruct the reason they clicked. For businesses using Framecipher for paid advertising, landing page messaging can also be coordinated with the campaign strategy.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <PosterButton href="/services/paid-advertising/google-ads" variant="outline">
                Explore Google Ads Management
              </PosterButton>
              <PosterButton href="/services/paid-advertising/meta-ads" variant="outline">
                Explore Meta Ads Management
              </PosterButton>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Link2 className="h-7 w-7 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">9 Traffic Sources</span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-white">
                We can review:
              </h3>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-white/[0.06] pt-6">
                {sources.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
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
