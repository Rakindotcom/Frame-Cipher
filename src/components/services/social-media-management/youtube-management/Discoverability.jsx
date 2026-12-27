'use client'

import React from 'react'
import { Search, Image as ImageIcon, Clock, Heart, TrendingUp, Check } from 'lucide-react'

const factors = [
  {
    icon: Search,
    title: 'YouTube Search Discovery',
    intro: 'YouTube Search helps viewers find videos related to their queries. We consider:',
    bullets: [
      'Search intent',
      'Topic relevance',
      'Video titles',
      'Descriptions',
      'Video content',
      'Audience needs',
      'Competitive results',
      'Content quality',
    ],
    closing:
      'Search optimization is not about inserting keywords everywhere. It is about creating a useful video that clearly addresses the topic a viewer is looking for.',
  },
  {
    icon: ImageIcon,
    title: 'Video Packaging: Titles & Thumbnails',
    intro: 'Your title and thumbnail form the first impression of a video. We work to make the packaging:',
    bullets: [
      'Clear',
      'Relevant',
      'Compelling',
      'Consistent with the actual video',
      'Appropriate for the target audience',
    ],
    closing:
      'YouTube identifies titles and thumbnails as important parts of content packaging and recommends evaluating them in the context of audience response and performance. We avoid misleading clickbait because a strong click means little if the video fails to deliver what the viewer expected.',
  },
  {
    icon: Clock,
    title: 'Viewer Retention & Engagement',
    intro:
      'Getting someone to click is only the beginning. The video must then deliver enough value to keep viewers engaged. We analyze areas such as:',
    bullets: [
      'Intro performance',
      'Early drop-offs',
      'Audience retention',
      'Average view duration',
      'Content pacing',
      'Repeated drop-off points',
      'Strong moments',
      'Viewer response',
    ],
    closing:
      'YouTube provides retention data to help creators understand where viewers stay, leave, rewatch, or lose interest. These insights can influence future scripts, editing, hooks, structure, and content topics.',
  },
  {
    icon: Heart,
    title: 'Viewer Satisfaction & Content Value',
    paragraphs: [
      'Views alone do not tell the whole story. A successful content strategy should consider whether viewers found the video useful, enjoyable, relevant, or worth returning to.',
      "YouTube's recommendation guidance describes content performance through three broad areas: appeal, engagement, and satisfaction.",
      'That means our focus stays on creating content that earns attention and delivers on the promise made by the title and thumbnail.',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Topic Interest, Competition & Seasonality',
    paragraphs: [
      'Even strong content operates within a competitive environment. Audience interest can change by topic, location, season, trend, and time of year. Competition also affects the number of impressions a video may receive.',
      'YouTube specifically identifies topic interest, competition, and seasonality as external factors that can affect content reach.',
      'We use these factors when planning content rather than treating every performance change as an SEO issue.',
    ],
  },
]

export default function Discoverability() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            YouTube Search, Recommendations &amp; Viewer Behavior
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            YouTube discovery does not depend on one universal ranking factor. Search and recommendation systems use different signals and surfaces to connect viewers with content they are likely to watch and enjoy.
          </p>
          <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
            YouTube describes search around relevance, engagement, and quality, while recommendations consider viewer behavior, content performance, personalization, and satisfaction. Our strategy therefore focuses on the complete viewer experience.
          </p>
        </div>

        {/* Modality B Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {factors.map((item, index) => {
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
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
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
