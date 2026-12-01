'use client'

import React from 'react'
import Link from 'next/link'
import {
  Share2,
  Camera,
  Briefcase,
  Video,
  PlaySquare,
  ArrowRight,
} from 'lucide-react'

const platforms = [
  {
    title: 'Facebook',
    icon: Share2,
    href: '/services/social-media-management/facebook',
    body: 'We manage Facebook pages with a focus on useful content, community engagement, customer communication, local discovery, and consistent brand presence. Depending on your strategy, management can include posts, Reels, Stories, Groups, events, reviews, and community interactions.',
  },
  {
    title: 'Instagram',
    icon: Camera,
    href: '/services/social-media-management/instagram',
    body: 'We manage Instagram content across formats such as feed posts, carousels, Stories, and Reels. The strategy combines visual storytelling, educational content, product or service promotion, community interaction, and short-form video based on your audience and business objectives.',
  },
  {
    title: 'LinkedIn',
    icon: Briefcase,
    href: '/services/social-media-management/linkedin',
    body: 'We manage LinkedIn company pages and can support founder or executive content where it makes sense for a B2B strategy. Content can include thought leadership, industry insights, company updates, educational posts, employer-brand content, and relevant professional commentary.',
  },
  {
    title: 'TikTok',
    icon: Video,
    href: '/services/social-media-management/tiktok-management',
    body: 'We create and manage TikTok content around short-form storytelling, native creative formats, relevant trends, and audience discovery. Content concepts are developed specifically for TikTok instead of simply reposting content created for another platform.',
  },
  {
    title: 'YouTube',
    icon: PlaySquare,
    href: '/services/social-media-management/youtube-management',
    body: 'We support YouTube channel management with a focus on content planning, publishing, titles, descriptions, thumbnails, playlists, and audience engagement. Where appropriate, we also connect long-form YouTube content with Shorts and other social formats to extend the value of your production.',
  },
]

export default function Platforms() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Social Media Platforms We Manage.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            Each platform is planned around its own audience, format conventions, and role within your marketing strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform, index) => {
            const Icon = platform.icon
            return (
              <article
                key={platform.title}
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

                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    <Link href={platform.href} className="hover:text-zinc-200 transition-colors">
                      {platform.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {platform.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <Link
                    href={platform.href}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-zinc-300 transition-colors"
                  >
                    <span>Explore {platform.title} Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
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
