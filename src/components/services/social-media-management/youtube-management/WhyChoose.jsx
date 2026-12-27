'use client'

import React from 'react'
import {
  Users,
  Video,
  Workflow,
  Clapperboard,
  UserCheck,
  Globe2,
  Lock,
  FileBarChart,
} from 'lucide-react'

const standards = [
  {
    icon: Users,
    title: 'One In-House Team',
    body: 'You work with one coordinated team for strategy, content, SEO, design, editing, and reporting rather than managing disconnected providers.',
  },
  {
    icon: Video,
    title: 'YouTube-Specific Strategy',
    body: "We treat YouTube differently from Facebook, Instagram, TikTok, or LinkedIn. The content, packaging, search strategy, and measurement framework are built around YouTube's viewing environment.",
  },
  {
    icon: Workflow,
    title: 'Production & Optimization in One Workflow',
    body: 'Your content does not stop at video production. We connect production with titles, thumbnails, SEO, publishing, analytics, and ongoing optimization.',
  },
  {
    icon: Clapperboard,
    title: 'Long-Form + Shorts Strategy',
    body: 'We can structure both long-form and Shorts content within one broader channel strategy when both formats fit your audience and goals.',
  },
  {
    icon: UserCheck,
    title: 'Human Review & Approval',
    body: 'Content goes through human review before publication to maintain accuracy, quality, brand alignment, and consistency.',
  },
  {
    icon: Globe2,
    title: 'Bangladesh & International Experience',
    body: 'Framecipher serves businesses in Bangladesh while also working with international-market requirements. We can adapt content strategies around different audiences, markets, customer journeys, and business objectives.',
  },
  {
    icon: Lock,
    title: 'Client-Owned Accounts & Secure Access',
    body: 'Your YouTube channel and business assets remain under your ownership. We use the access required to perform the agreed work without taking ownership of your core business account.',
  },
  {
    icon: FileBarChart,
    title: 'Clear Reporting & Communication',
    body: 'You receive clear reporting around agreed performance metrics, completed work, content output, and recommended next steps.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher for YouTube Management
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            YouTube management works best when strategy, production, SEO, and business objectives are connected.
          </p>
        </div>

        {/* Modality B Standards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
