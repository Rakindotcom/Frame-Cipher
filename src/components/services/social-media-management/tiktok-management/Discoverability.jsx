'use client'

import React from 'react'
import { Search, Type, User, Compass, Check } from 'lucide-react'

const pillars = [
  {
    icon: Search,
    title: 'Search-Aware Content',
    intro:
      'We create content around topics people may actually want to discover. Instead of producing a generic video about a product, we can build content around:',
    bullets: [
      'Questions',
      'Problems',
      'Comparisons',
      'Use cases',
      'Tutorials',
      'Product decisions',
      'Service-related topics',
    ],
    closing:
      'This creates a clearer relationship between: What people want → What they search or explore → What your content answers.',
  },
  {
    icon: Type,
    title: 'Captions & On-Screen Text',
    intro: 'Captions and on-screen text help provide context around a video. We use them to:',
    bullets: [
      'Clarify the topic',
      'Reinforce the message',
      'Support accessibility',
      'Improve content comprehension',
      'Naturally incorporate relevant terminology',
    ],
    closing:
      'We avoid forcing keywords into captions or on-screen text. The goal is useful, readable content first.',
  },
  {
    icon: User,
    title: 'Profile & Bio Optimization',
    intro:
      'Your profile should quickly communicate who you are, what you offer, who you serve, why someone should follow you, and what action someone can take next. Profile optimization can include:',
    bullets: [
      'Bio messaging',
      'Brand positioning',
      'Profile information',
      'Visual consistency',
      'Available calls to action',
      'Link strategy where available',
      'Pinned-video planning',
    ],
    closing:
      'Where appropriate, we can organize pinned videos around important first-visit questions: Who are we? What do we offer? Why should you trust us? What should you watch first?',
  },
  {
    icon: Compass,
    title: 'Topic & Keyword Research',
    intro:
      'TikTok keyword research is not simply about collecting high-volume terms. We look for topics that connect audience interest with your business. Research may include:',
    bullets: [
      'Customer questions',
      'Product-related searches',
      'Service topics',
      'Industry terminology',
      'Problem-based searches',
      'Comparison topics',
      'Educational opportunities',
      'Competitor content gaps',
    ],
    closing:
      'These insights can then feed into video ideas, scripts, hooks, captions, on-screen text, and publishing plans.',
  },
]

export default function Discoverability() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            TikTok Search &amp; Content Discoverability
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            TikTok is not only a scrolling environment. People can also use the platform to discover information, products, businesses, creators, and ideas. That makes discoverability an important part of professional TikTok management.
          </p>
        </div>

        {/* 2x2 Modality B Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pillars.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  <ul className="mt-4 grid gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.closing}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
