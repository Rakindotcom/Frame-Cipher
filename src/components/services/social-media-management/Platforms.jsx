'use client'

import React from 'react'
import Link from 'next/link'
import {
  Share2,
  Camera,
  Briefcase,
  Video,
  PlaySquare,
  ArrowUpRight,
  ArrowRight,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const platforms = [
  {
    title: 'Facebook',
    icon: Share2,
    href: '/services/social-media-management/facebook',
    body: 'We manage Facebook pages with a focus on useful content, community engagement, customer communication, local discovery, and consistent brand presence. Depending on your strategy, management can include posts, Reels, Stories, Groups, events, reviews, and community interactions.',
    telemetry: { speed: 'Daily Posts', tag: 'Community & Groups', score: 'Local Discovery' },
  },
  {
    title: 'Instagram',
    icon: Camera,
    href: '/services/social-media-management/instagram',
    body: 'We manage Instagram content across formats such as feed posts, carousels, Stories, and Reels. The strategy combines visual storytelling, educational content, product or service promotion, community interaction, and short-form video based on your audience and business objectives.',
    telemetry: { speed: 'Grid & Reels', tag: 'Visual Narrative', score: 'High Engagement' },
  },
  {
    title: 'LinkedIn',
    icon: Briefcase,
    href: '/services/social-media-management/linkedin',
    body: 'We manage LinkedIn company pages and can support founder or executive content where it makes sense for a B2B strategy. Content can include thought leadership, industry insights, company updates, educational posts, employer-brand content, and relevant professional commentary.',
    telemetry: { speed: 'B2B Cadence', tag: 'Thought Leadership', score: 'Executive Trust' },
  },
  {
    title: 'TikTok',
    icon: Video,
    href: '/services/social-media-management/tiktok-management',
    body: 'We create and manage TikTok content around short-form storytelling, native creative formats, relevant trends, and audience discovery. Content concepts are developed specifically for TikTok instead of simply reposting content created for another platform.',
    telemetry: { speed: 'Trend Sprints', tag: 'Native Formats', score: 'Viral Reach' },
  },
  {
    title: 'YouTube',
    icon: PlaySquare,
    href: '/services/social-media-management/youtube-management',
    body: 'We support YouTube channel management with a focus on content planning, publishing, titles, descriptions, thumbnails, playlists, and audience engagement. Where appropriate, we also connect long-form YouTube content with Shorts and other social formats to extend the value of your production.',
    telemetry: { speed: 'Long & Shorts', tag: 'Channel Ops', score: 'Search & Shelf' },
  },
]

export default function Platforms() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Social Media Platforms We Manage.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Each platform is planned around its own audience, format conventions, and role within your marketing strategy.
          </p>
        </div>

        {/* 5 Platforms Nuxt Module Grid (Directives 20 & 22) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform, index) => {
            const Icon = platform.icon
            return (
              <article
                key={platform.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        Platform {String(index + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-400" />
                    </div>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    <Link href={platform.href} className="hover:text-purple-300 transition-colors">
                      {platform.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {platform.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] space-y-4">
                  <Link
                    href={platform.href}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-purple-400 hover:text-white transition-colors"
                  >
                    <span>Explore {platform.title} Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                  <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between overflow-hidden gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{platform.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{platform.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                        <span>{platform.telemetry.score}</span>
                      </span>
                    </div>
                    <span className="flex h-6 px-2 items-center justify-center rounded border border-white/[0.1] bg-white/[0.04] text-[11px] font-mono text-zinc-400 shrink-0 group-hover:border-purple-600/50 group-hover:bg-purple-600/10 group-hover:text-purple-600 transition-colors">
                      &gt;_
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
