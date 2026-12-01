'use client'

import React from 'react'
import { Layers, Sparkles, Cpu, Globe, Lock, Eye } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const advantages = [
  {
    num: '01',
    icon: Layers,
    title: 'One In-House Team',
    body: 'Meta Ads does not operate separately from creative, landing pages, analytics, and conversion systems. Framecipher brings advertising, video production, graphic design, direct-response copywriting, and landing-page engineering into one in-house team, making it easier to identify and solve problems beyond the ad account itself.',
    proof: 'Video editors, copywriters & media buyers sitting in one room.',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'Creative + Performance Strategy',
    body: 'We do not treat media buying and creative as separate disciplines. The same campaign needs a strong offer, relevant messaging, appropriate mobile vertical formats, accurate tracking, and a clear path to conversion.',
    proof: 'Direct response video scripts & carousels engineered specifically to lower CAC.',
  },
  {
    num: '03',
    icon: Cpu,
    title: 'Data Before Scaling',
    body: 'We want campaigns to produce usable information before scaling spend aggressively. Conversion signals, creative performance, audience behavior, and business margins all contribute to the next budget decision.',
    proof: 'Server-side CAPI verified data prior to Advantage+ automated budget scaling.',
  },
  {
    num: '04',
    icon: Globe,
    title: 'Bangladesh & International Experience',
    body: 'Framecipher is based in Bangladesh and works with businesses targeting both local and international markets. That means campaign planning can account for differences in market size, competition, language, buying behavior, creative style, and customer journey.',
    proof: 'Proven track records in Dhaka, USA, UK, Australia, Canada, and UAE.',
  },
  {
    num: '05',
    icon: Lock,
    title: 'Transparent Account Ownership',
    body: 'Your Meta Business account and advertising assets remain under your control. You retain full administrative access to campaign data, spend information, audiences, creative assets, and account history throughout the engagement.',
    proof: 'Zero black-box agency accounts. You hold 100% legal ownership forever.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Modality E Asymmetrical Editorial Split (5 cols sticky + 7 cols feed) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Sticky Anchor (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Businesses Choose Framecipher.
            </h2>

            <p className="text-base font-normal leading-relaxed text-zinc-300">
              The way a Meta campaign is managed matters as much as the ad spend. We operate with strict creative accountability, technical server-side attribution, and total transparency.
            </p>

            {/* Permanent Account Ownership Callout Box */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-purple-600 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-200 font-semibold">
                  100% Meta Asset Ownership
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                Your Meta Business Manager, Pixels, custom audiences, catalog feeds, and billing stay registered to your company. You never lose historical data or pixel learning if you ever choose to bring ads in-house.
              </p>
            </div>

            <div className="pt-2">
              <PosterButton href="/contact" variant="primary" className="whitespace-nowrap">
                Book a Strategy Walkthrough &rarr;
              </PosterButton>
            </div>
          </div>

          {/* Right Column: Scrolling Standards Feed (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {advantages.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 space-y-4 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums whitespace-nowrap">
                      Standard {item.num}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
