'use client'

import React from 'react'
import Link from 'next/link'
import { Share2, Camera, Briefcase, Clapperboard, PlayCircle, Check, ArrowRight } from 'lucide-react'

const individualDecisions = [
  'What to publish',
  'Which formats to use',
  'Which content pillars matter',
  'What publishing cadence makes sense',
  "How the platform's audience should be addressed",
  'Which platform-specific objectives matter',
]

const platforms = [
  {
    icon: Share2,
    title: 'Facebook Management',
    href: '/services/social-media-management/facebook',
    body: 'Facebook planning can support promotional content, educational posts, community-focused communication, product updates, offers, and other content relevant to the platform. Our cross-platform calendar helps ensure Facebook activity fits into wider campaigns instead of operating independently.',
  },
  {
    icon: Camera,
    title: 'Instagram Management',
    href: '/services/social-media-management/instagram',
    body: 'Instagram planning can coordinate Reels, carousels, Stories, visual posts, campaigns, product content, and brand storytelling with the broader content strategy. The calendar helps determine how Instagram contributes to the same campaign without simply duplicating content from other platforms.',
  },
  {
    icon: Briefcase,
    title: 'LinkedIn Management',
    href: '/services/social-media-management/linkedin',
    body: 'LinkedIn content can support thought leadership, professional insights, company updates, case studies, expertise, and B2B communication. Cross-platform planning helps connect LinkedIn content with broader business campaigns while preserving its professional context.',
  },
  {
    icon: Clapperboard,
    title: 'TikTok Management',
    href: '/services/social-media-management/tiktok-management',
    body: 'TikTok planning focuses on short-form video ideas and platform-appropriate execution. A wider content calendar can identify which campaigns, source materials, educational ideas, or product stories can be adapted into TikTok content.',
  },
  {
    icon: PlayCircle,
    title: 'YouTube Management',
    href: '/services/social-media-management/youtube-management',
    body: 'YouTube can provide long-form education, product demonstrations, tutorials, expert content, interviews, Shorts, and other video assets. Cross-platform planning can connect YouTube content with supporting social posts, campaigns, website content, and other audience touchpoints.',
  },
]

export default function WhereFits() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Where Content Calendar &amp; Strategy Fits With Platform Management
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Each Framecipher platform-specific management service includes content strategy work for that individual platform.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Content Calendar &amp; Strategy sits above those individual plans. It connects them into one coordinated business content system.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
              <p className="font-mono text-xs text-zinc-400">
                Individual platform strategy includes decisions such as:
              </p>
              <ul className="mt-4 grid gap-y-2.5 gap-x-4 sm:grid-cols-2">
                {individualDecisions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
                  >
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 5 Platform Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform, index) => {
            const Icon = platform.icon
            return (
              <article
                key={platform.title}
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
                    {platform.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {platform.body}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <Link
                    href={platform.href}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-medium text-zinc-200 transition-colors duration-200 hover:border-purple-600/50 hover:bg-purple-600/10 hover:text-white"
                  >
                    <span>Explore {platform.title}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-purple-600"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
