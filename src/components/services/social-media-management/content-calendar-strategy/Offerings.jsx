'use client'

import React from 'react'
import {
  Compass,
  Layers,
  CalendarDays,
  Shuffle,
  Megaphone,
  Repeat2,
  ClipboardCheck,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    icon: Compass,
    title: 'Content Strategy & Goal Alignment',
    intro:
      'We establish the strategic foundation before building the publishing calendar. Our planning considers your business objectives, audience, offers, brand positioning, existing content, active platforms, and available production capacity.',
    listLabel: 'What We Do:',
    bullets: [
      'Business goal alignment',
      'Audience and customer understanding',
      'Content objectives',
      'Platform role definition',
      'Campaign priorities',
      'Messaging direction',
      'Content format planning',
      'CTA planning',
      'Publishing cadence recommendations',
      'Content planning priorities',
    ],
    closing:
      'The strategy determines what your content needs to communicate. The calendar turns those decisions into an actionable publishing plan.',
  },
  {
    icon: Layers,
    title: 'Audience & Content Pillar Planning',
    intro:
      "A strong content calendar needs more than a list of topics. We organize your content around practical content pillars that reflect your audience's interests and your business priorities.",
    listLabel: 'Depending on the business, pillars may include:',
    bullets: [
      'Educational content',
      'Product or service education',
      'Industry insights',
      'Customer questions',
      'Case studies and proof',
      'Brand stories',
      'Behind-the-scenes content',
      'Community-focused content',
      'Promotional content',
      'Seasonal or campaign content',
    ],
    closing:
      'Each pillar can generate multiple topics and formats without forcing your team to repeatedly start from a blank page. We also consider different audience needs and stages of the customer journey so the calendar does not become a continuous stream of promotional posts.',
  },
  {
    icon: CalendarDays,
    title: 'Cross-Platform Calendar Planning',
    intro:
      'We create a master content calendar that gives your team one coordinated view of planned activity across the platforms you use.',
    listLabel: 'The calendar can organize:',
    bullets: [
      'Content topics',
      'Content pillars',
      'Platforms',
      'Publishing dates',
      'Formats',
      'Campaigns',
      'CTAs',
      'Required assets',
      'Production deadlines',
      'Approval deadlines',
      'Publishing status',
    ],
    closing:
      'This helps prevent scheduling conflicts, missed campaign opportunities, inconsistent messaging, and unnecessary duplication. The goal is one practical planning system instead of several disconnected content schedules.',
  },
  {
    icon: Shuffle,
    title: 'Platform-Specific Content Adaptation',
    intro:
      'Coordinated content does not mean publishing the same asset everywhere. A campaign can have one central message while its execution changes according to the platform.',
    listLabel: 'For example, one campaign may become:',
    bullets: [
      'An Instagram carousel',
      'A Facebook post',
      'A LinkedIn insight',
      'A TikTok video',
      'A YouTube video or Short',
    ],
    closing:
      'The message remains aligned, but the format, hook, presentation, length, tone, and CTA can change according to the platform and audience. This gives your brand consistency without making every social channel look identical.',
  },
  {
    icon: Megaphone,
    title: 'Campaign & Launch Coordination',
    intro:
      'Important campaigns need more than one announcement. We plan content across the campaign lifecycle so audiences can encounter the right information at different stages.',
    listLabel: 'Campaign planning can include:',
    bullets: [
      'Pre-launch awareness',
      'Educational content',
      'Launch announcements',
      'Product or service highlights',
      'Social proof',
      'FAQs and objection handling',
      'Reminder content',
      'Promotional content',
      'Follow-up content',
      'Post-campaign content',
    ],
    closing:
      'We can also work backward from important dates to establish production, review, approval, and publishing deadlines. This gives your team more time to prepare instead of rushing campaign content immediately before launch.',
  },
  {
    icon: Repeat2,
    title: 'Repurposing & Asset Planning',
    intro:
      'Repurposing works best when it is planned before production. We identify high-value source content and determine how it can support additional platform-specific content.',
    listLabel: 'For example, one long-form YouTube video could become:',
    bullets: [
      'YouTube Shorts',
      'TikTok clips',
      'Instagram Reels',
      'LinkedIn insights',
      'Facebook posts',
      'Supporting campaign content',
    ],
    closing:
      'The objective is not to copy the same asset everywhere. It is to identify the useful ideas inside one source asset and adapt them into formats that make sense for different platforms. This can help businesses get more value from each production effort while maintaining platform-specific quality.',
  },
  {
    icon: ClipboardCheck,
    title: 'Approval & Production Workflow',
    intro:
      'A content calendar should make production easier, not become another document that nobody updates.',
    listLabel: 'We can establish a clear workflow for:',
    bullets: [
      'Content planning',
      'Asset requirements',
      'Content ownership',
      'Production deadlines',
      'Review stages',
      'Client approvals',
      'Revisions',
      'Final publishing',
      'Version control',
      'Schedule changes',
    ],
    closing:
      'For businesses with internal teams, the calendar can serve as a shared planning system. For businesses using Framecipher for platform management, the same framework can connect planning with content production and publishing.',
  },
  {
    icon: BarChart3,
    title: 'Performance Review & Calendar Optimization',
    intro:
      'A content calendar should evolve as your business, audience, campaigns, and content performance change.',
    listLabel: 'Depending on the platform and objective, we can review relevant signals such as:',
    bullets: [
      'Reach',
      'Engagement',
      'Saves and shares',
      'Video views',
      'Watch behavior',
      'Profile activity',
      'Website clicks',
      'Leads',
      'Campaign response',
      'Conversion-related actions',
    ],
    closing:
      'The purpose is not to chase every short-term metric. Performance insights help determine which topics, formats, messages, campaigns, and content approaches deserve more attention in future planning.',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What Our Content Calendar &amp; Strategy Service Includes
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Build My Content Calendar
            </PosterButton>
          </div>
        </div>

        {/* Modality B Capability Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item, index) => {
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

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    {item.listLabel && (
                      <p className="mb-3 font-mono text-xs text-zinc-400">{item.listLabel}</p>
                    )}
                    <ul className="space-y-2">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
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
                  </div>

                  {item.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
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
