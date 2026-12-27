'use client'

import React from 'react'
import { Share2, Camera, Briefcase, Clapperboard, PlayCircle, MapPin } from 'lucide-react'

const platforms = [
  {
    icon: Share2,
    title: 'Facebook Community Management',
    body: 'Facebook can generate comments, Messenger conversations, reviews, recommendations, and customer questions. We manage the relevant interactions within your agreed scope while keeping responses aligned with your brand voice.',
  },
  {
    icon: Camera,
    title: 'Instagram Community Management',
    body: 'Instagram communities often interact through comments, DMs, Stories, Reels, and other content touchpoints. We help manage those conversations while maintaining a consistent response style across the account.',
  },
  {
    icon: Briefcase,
    title: 'LinkedIn Community Management',
    body: 'LinkedIn interactions often involve professional questions, industry discussions, prospects, partners, and business audiences. Responses are adapted to a professional and context-driven communication style.',
  },
  {
    icon: Clapperboard,
    title: 'TikTok Community Management',
    body: 'TikTok conversations can develop quickly around videos, trends, questions, and audience reactions. We monitor relevant interactions and respond in a way that fits the platform and your brand.',
  },
  {
    icon: PlayCircle,
    title: 'YouTube Community Management',
    body: 'YouTube can generate ongoing discussion around long-form videos, Shorts, and channel content. We can support comment monitoring, response, moderation, and community interaction within the agreed scope. YouTube provides channel owners and moderators with tools for filtering, holding, hiding, and reviewing comments, making moderation an important part of ongoing channel management.',
  },
  {
    icon: MapPin,
    title: 'Google Business Profile Reviews',
    body: 'For eligible and verified Business Profiles, businesses can respond to customer reviews. We can support review monitoring and professional response management within the agreed scope. Google also allows Business Profile managers to respond to reviews without requiring businesses to share their account password.',
  },
]

export default function Platforms() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Community Management Across Your Social Platforms
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Different platforms create different types of conversations. We adapt response style, moderation, and engagement workflows to the platform rather than using one identical approach everywhere.
          </p>
        </div>

        {/* 6 Platform Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((item, index) => {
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
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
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
