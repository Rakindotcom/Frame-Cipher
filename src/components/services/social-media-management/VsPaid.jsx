'use client'

import React from 'react'
import { ShieldCheck, Zap, Layers } from 'lucide-react'
import PosterButton from '../../home/PosterButton'

const comparisonRows = [
  {
    organic: 'Covers your unpaid presence',
    paid: 'Uses an advertising budget to reach selected audiences',
  },
  {
    organic: 'Includes content strategy, creation, publishing, and community engagement',
    paid: 'Supports specific campaign objectives such as leads, sales, or traffic',
  },
  {
    organic: 'Built around profile management and reporting',
    paid: 'Built around targeting, budgets, and campaign optimization',
  },
  {
    organic: 'Results build gradually through consistent execution',
    paid: 'Can generate reach soon after a campaign launches',
  },
  {
    organic: 'Keeps working while the budget stays constant',
    paid: 'Requires ongoing spend to maintain distribution',
  },
  {
    organic: 'Develops relationships with an existing audience',
    paid: 'Reaches new audiences who have no prior relationship with you',
  },
]

const reasons = [
  {
    title: 'A Managed Profile Builds Trust for Paid Traffic',
    icon: ShieldCheck,
    body: 'When someone discovers your business through an ad and then checks your profile, an active, useful presence gives them information and trust signals they would not get from the ad alone.',
  },
  {
    title: 'Paid Campaigns Distribute What Matters Faster',
    icon: Zap,
    body: 'Organic publishing builds reach over time. Paid social can push an important offer, launch, or campaign to a targeted audience without waiting for organic distribution to catch up.',
  },
  {
    title: 'They Support Different Parts of the Same Funnel',
    icon: Layers,
    body: 'Organic builds the presence that paid traffic lands on, while paid creates the demand and reach that the organic presence then has to convert. Together they reinforce each other rather than competing for the same budget.',
  },
]

export default function VsPaid() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Organic Social Media Management vs Paid Advertising.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Social media management and paid social advertising support different parts of your marketing system.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] mb-12 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm border-collapse">
              <caption className="sr-only">
                Comparison of organic social media management and paid social advertising
              </caption>
              <thead className="border-b border-white/[0.08] bg-white/[0.02] font-mono text-xs uppercase tracking-[0.14em]">
                <tr>
                  <th scope="col" className="w-1/2 border-r border-white/[0.08] p-4 sm:p-5 text-white">
                    Organic Social (Unpaid Presence)
                  </th>
                  <th scope="col" className="w-1/2 p-4 sm:p-5 text-zinc-300">
                    Paid Social (Targeted Media Spend)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                {comparisonRows.map((row, rIdx) => (
                  <tr key={rIdx} className="align-top transition-colors duration-200 hover:bg-[#18181B]">
                    <td className="border-r border-white/[0.08] p-4 sm:p-5 font-normal text-zinc-200">
                      {row.organic}
                    </td>
                    <td className="p-4 sm:p-5 font-normal text-zinc-300">
                      {row.paid}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2 Detail Cards */}
        <div className="grid gap-6 md:grid-cols-2 mb-16">
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-3 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              Organic Social Focus
            </span>
            <h3 className="font-heading text-xl font-medium tracking-tight text-white">
              Sustained Presence &amp; Brand Equity
            </h3>
            <p className="text-sm font-normal leading-relaxed text-zinc-300">
              Covers your unpaid presence: content strategy, content creation, publishing, community engagement, profile management, and reporting. The goal is to build a consistent presence and develop relationships with your audience over time.
            </p>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-5 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                Paid Social Focus
              </span>
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Targeted Acquisition &amp; Velocity
              </h3>
              <p className="text-sm font-normal leading-relaxed text-zinc-300">
                Uses advertising budgets to reach selected audiences and support specific campaign objectives such as lead generation, ecommerce sales, traffic, remarketing, or campaign promotion. Framecipher provides paid advertising separately through our broader Paid Advertising Services.
              </p>
            </div>
            <div>
              <PosterButton href="/services/paid-advertising" variant="outline" className="whitespace-nowrap">
                Explore Paid Advertising Services &rarr;
              </PosterButton>
            </div>
          </div>
        </div>

        {/* Why Businesses May Need Both Header & Cards */}
        <div className="border-t border-white/[0.08] pt-14">
          <div className="max-w-3xl space-y-3 mb-10">
            <h3 className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-white">
              Why Businesses May Need Both
            </h3>
            <p className="text-base text-zinc-300 font-normal leading-relaxed">
              Organic and paid social support each other rather than competing for the same budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <div
                  key={reason.title}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs tabular-nums text-zinc-500 whitespace-nowrap">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="font-heading text-lg font-medium tracking-tight text-white">
                      {reason.title}
                    </h4>

                    <p className="mt-3 text-xs sm:text-sm font-normal text-zinc-300 leading-relaxed">
                      {reason.body}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
