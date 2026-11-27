'use client'

import React from 'react'
import {
  GraduationCap,
  Megaphone,
  MessageCircle,
  ShieldCheck,
  Calendar,
  RefreshCw,
  Check,
  Download,
  Star,
  Activity,
} from 'lucide-react'

const pillars = [
  {
    title: 'Educational Content',
    icon: GraduationCap,
    body: 'Educational content helps your audience understand problems, solutions, products, services, and industry topics with practical takeaways.',
    examples: ['Tips & practical advice', 'How-to tutorials', 'Explanations & breakdowns', 'Guides & checklists', 'Common FAQs answered'],
    telemetry: { speed: 'Weekly Sprints', tag: 'Authority', score: 'Top of Funnel' },
  },
  {
    title: 'Promotional Content',
    icon: Megaphone,
    body: 'Promotional content communicates your products, services, offers, launches, and campaigns without making every post feel like an advertisement. We balance promotional messages with educational, community, and brand-building content.',
    examples: ['Special offers & launches', 'Product feature highlights', 'Service packages & deliverables', 'Campaign milestones'],
    telemetry: { speed: 'Campaign Led', tag: 'Conversion', score: 'Direct Offer' },
  },
  {
    title: 'Engagement Content',
    icon: MessageCircle,
    body: 'Engagement content gives your audience a reason to interact rather than scroll past, creating active dialogue and community responsiveness.',
    examples: ['Conversational questions', 'Community polls & surveys', 'Topic discussions & debates', 'Interactive Stories & stickers', 'Audience opinion prompts'],
    telemetry: { speed: 'Interactive', tag: 'Community', score: 'High Retention' },
  },
  {
    title: 'Brand & Trust Content',
    icon: ShieldCheck,
    body: 'People often want to understand the business behind a product or service before they buy. We highlight authenticity, values, and client proof.',
    examples: ['Team introductions', 'Company values & culture', 'Work process & craftsmanship', 'Customer experience stories', 'Behind-the-scenes moments'],
    telemetry: { speed: 'Reputation', tag: 'Brand Story', score: 'Trust Signal' },
  },
  {
    title: 'Campaign & Seasonal Content',
    icon: Calendar,
    body: 'We plan content around launches, promotions, holidays, seasonal opportunities, events, and important business dates across your target markets.',
    examples: ['Festive & holiday campaigns', 'Seasonal product releases', 'Event live coverage & recaps', 'Strategic timeline mapping'],
    telemetry: { speed: 'Calendar SLA', tag: 'Key Dates', score: 'Market Aligned' },
  },
  {
    title: 'Content Repurposing',
    icon: RefreshCw,
    body: 'One strong piece of content can often support multiple social formats instead of being created from scratch each time. We adapt the message and format for each platform rather than copying the same post everywhere.',
    examples: ['Long-form video to vertical Reels/Shorts', 'Key quotes to multi-slide carousels', 'Key takeaways to LinkedIn thought pieces', 'Stories & micro-content'],
    telemetry: { speed: 'Omnichannel', tag: 'Asset Multiplier', score: 'High Efficiency' },
  },
]

export default function ContentStrategy() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4 mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            Social Media Content Strategy That Gives Every Post a Purpose.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            A social media strategy should not be a list of random posts. We build content around clear themes and business objectives so your audience sees a consistent story across your social channels.
          </p>
        </div>

        {/* 6 Pillars Nuxt Module Grid (Directives 20 & 22) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      Pillar 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium tracking-tight text-white group-hover:text-purple-300 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                    {pillar.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block mb-2">
                    Example Formats:
                  </span>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {pillar.examples.map((example, eIdx) => (
                      <li key={eIdx} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="leading-snug">{example}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Modality B Telemetry Footer (§20 Anti-Breakdown Guardrail) */}
                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between overflow-hidden gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-zinc-400 min-w-0 overflow-hidden">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Download className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{pillar.telemetry.speed}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Star className="h-3 w-3 text-zinc-400 shrink-0" />
                        <span>{pillar.telemetry.tag}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Activity className="h-3 w-3 text-purple-600 shrink-0" />
                        <span>{pillar.telemetry.score}</span>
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
