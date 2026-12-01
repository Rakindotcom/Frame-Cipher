'use client'

import React from 'react'
import { Search, Share2, Globe, Check } from 'lucide-react'

const channels = [
  {
    icon: Search,
    title: 'Google Ads to Amazon',
    desc: 'Capturing off-Amazon high-intent Google search demand and funneling shoppers directly to your Amazon product detail page or Storefront, tracking downstream Amazon conversions via Attribution tags.',
  },
  {
    icon: Share2,
    title: 'Meta Ads to Amazon',
    desc: 'Leveraging Instagram and Facebook video and carousel creative to generate visual demand, utilizing Amazon Brand Referral Bonus and Attribution to earn fee credits on external sales.',
  },
  {
    icon: Globe,
    title: 'External Influencers & Content',
    desc: 'Attributing creator content, email newsletters, TikTok traffic, and PR placements directly to Amazon add-to-carts, page views, and completed customer purchases.',
  },
]

const questions = [
  'Which external marketing channel drives the highest volume of verified Amazon orders?',
  'Which specific products generate higher conversion rates from external traffic vs. native ads?',
  'What is the true cost per acquisition when factoring in the Amazon Brand Referral Bonus?',
  'How do off-Amazon audiences improve Amazon listing conversion rates and BSR ranking signals?',
  'How does external Google/Meta ROAS compare against native Amazon Sponsored Products CPCs?',
  'Which creative hooks on social media translate into high-intent product detail page views?',
]

export default function Attribution() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Amazon Attribution &amp; Cross-Channel Measurement.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Amazon purchases do not always begin with an Amazon search. Shoppers frequently discover products across Google, Meta, TikTok, and influencer channels before completing their order on Amazon. Amazon Attribution provides verified tracking for non-Amazon marketing touchpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 mb-8">
          {channels.map((channel, idx) => {
            const Icon = channel.icon
            return (
              <div
                key={channel.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div className="mb-5 flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-medium text-white mb-2.5">
                  {channel.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                  {channel.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Reporting Questions Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 lg:p-10 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="max-w-3xl mb-6">
            <h3 className="font-heading text-xl sm:text-2xl font-medium text-white">
              Cross-Channel Questions We Clarify
            </h3>
            <p className="text-sm text-zinc-400 font-normal leading-relaxed mt-2">
              We consolidate available Amazon Advertising and external channel analytics into a unified executive reporting view, answering crucial strategic questions:
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/[0.06] pt-6 md:grid-cols-2">
            {questions.map((q) => (
              <li key={q} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">{q}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
