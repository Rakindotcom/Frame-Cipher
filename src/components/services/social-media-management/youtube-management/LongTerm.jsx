'use client'

import React from 'react'
import { Library, RefreshCw, Compass, Award, Check } from 'lucide-react'

const pillars = [
  {
    icon: Library,
    title: 'Build a Valuable Video Library',
    intro:
      'Every useful video can become another entry point into your brand. Over time, a well-organized library can cover:',
    bullets: [
      'Customer questions',
      'Industry topics',
      'Product education',
      'Service explanations',
      'Comparisons',
      'Tutorials',
      'Common problems',
      'Expert insights',
    ],
    closing:
      'A larger library can also give new viewers more relevant content to explore after discovering your channel. YouTube recommends building a substantial library of high-quality content to help viewers go deeper into a channel.',
  },
  {
    icon: RefreshCw,
    title: 'Update Underperforming Content',
    intro:
      'Not every video performs as expected. Instead of immediately abandoning it, we can review:',
    bullets: [
      'Topic relevance',
      'Title',
      'Thumbnail',
      'Introduction',
      'Retention',
      'Search intent',
      'Traffic sources',
      'Audience response',
    ],
    closing:
      'Where appropriate, updating packaging can change how viewers respond to a video. YouTube notes that changing titles or thumbnails can affect performance because it changes how viewers interact with the video.',
  },
  {
    icon: Compass,
    title: 'Create Multiple Discovery Entry Points',
    intro:
      'Your channel should not depend on one type of viewer discovery. We can build content around:',
    bullets: [
      'YouTube Search',
      'Recommended content',
      'Shorts',
      'Channel browsing',
      'Playlists',
      'Related videos',
      'External website traffic',
      'Social media distribution',
    ],
    closing:
      'Different discovery paths allow different audiences to enter your content ecosystem.',
  },
  {
    icon: Award,
    title: 'Build Topic Authority Over Time',
    paragraphs: [
      'Consistently covering relevant topics can help establish your brand as a useful source of information within its niche.',
      'That does not mean publishing the same topic repeatedly. Instead, we build connected content around important customer problems, questions, products, and areas of expertise.',
    ],
  },
]

export default function LongTerm() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why YouTube Content Can Create Long-Term Discovery Opportunities
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Unlike fast-moving social feeds, YouTube videos can continue generating discovery opportunities after publication when the topic remains relevant and viewers continue to find value in the content. That makes a well-managed video library a potential long-term business asset.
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

                  {item.intro && (
                    <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.intro}
                    </p>
                  )}

                  {item.paragraphs && (
                    <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  )}

                  {item.bullets && item.bullets.length > 0 && (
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
                  )}

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
