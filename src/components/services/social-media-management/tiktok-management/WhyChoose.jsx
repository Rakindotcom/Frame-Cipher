'use client'

import React from 'react'
import {
  Users,
  Clapperboard,
  Search,
  UserCheck,
  Globe2,
  Lock,
  FileBarChart,
  TrendingUp,
  Check,
} from 'lucide-react'

const standards = [
  {
    icon: Users,
    title: 'One In-House Team',
    body: 'Strategy, content, SEO, creative production, and reporting stay connected through one in-house team. You do not need to coordinate separate freelancers for every part of your TikTok workflow.',
  },
  {
    icon: Clapperboard,
    title: 'TikTok-Native Content Strategy',
    body: 'TikTok content should not feel like a resized Facebook post or an Instagram caption placed on a video. We develop content around short-form storytelling, hooks, audience questions, trends, visual communication, and the way your specific market consumes content.',
  },
  {
    icon: Search,
    title: 'Search-Aware Content',
    body: 'We incorporate search and discoverability into content planning without turning every video into keyword-stuffed copy. Topics, captions, on-screen text, profile information, and content structure are considered together.',
  },
  {
    icon: UserCheck,
    title: 'Human Review & Approval',
    body: 'Your brand should remain yours. We use a defined review process so content can be checked before publishing for:',
    points: [
      'Accuracy',
      'Tone',
      'Messaging',
      'Offers',
      'Product information',
      'Brand requirements',
    ],
  },
  {
    icon: Globe2,
    title: 'Bangladesh & International Experience',
    body: 'Framecipher is based in Bangladesh and supports businesses targeting both local and international markets. For Bangladesh campaigns, content can be adapted to Bangla, English, or natural Banglish where appropriate. For international campaigns, we adapt content to the target market rather than applying one generic content calendar everywhere.',
  },
  {
    icon: Lock,
    title: 'Client-Owned Accounts & Secure Access',
    body: 'Your TikTok account remains under your ownership. Where supported, we prefer platform-based or role-based access rather than unnecessary password sharing. Access is limited to what the team needs to perform the agreed work.',
  },
  {
    icon: FileBarChart,
    title: 'Clear Reporting & Communication',
    body: 'You should know:',
    points: [
      'What is being produced',
      'What was published',
      'What performed well',
      'What underperformed',
      'What we learned',
      'What we recommend changing',
    ],
    closing: 'Our reporting is designed to make those decisions easier to understand.',
  },
  {
    icon: TrendingUp,
    title: 'Evidence-Based Optimization',
    body: 'We do not rely on assumptions about what will work forever. We use content performance, audience response, and business data where available to guide future content decisions.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher for TikTok Management
          </h2>
        </div>

        {/* Modality B Standards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map((item, index) => {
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
                    {item.body}
                  </p>

                  {item.points && item.points.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{point}</span>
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
