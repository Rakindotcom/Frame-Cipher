'use client'

import React from 'react'
import { CalendarDays, Layers, Compass, Repeat2, Users, Globe2 } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const standards = [
  {
    icon: CalendarDays,
    title: 'One Coordinated Content System',
    body: 'Your social platforms can work from one strategic calendar instead of disconnected schedules. This gives your team a clearer view of campaigns, content priorities, production requirements, and publishing activity.',
  },
  {
    icon: Layers,
    title: 'Platform-Native Planning',
    body: 'We maintain consistency in the core message while adapting content for the platform where it will appear. The goal is not to make every platform identical.',
  },
  {
    icon: Compass,
    title: 'Strategy Before Scheduling',
    body: 'We do not begin with a list of dates. We begin with business goals, audience needs, content pillars, campaigns, platform roles, and content priorities.',
  },
  {
    icon: Repeat2,
    title: 'Repurposing Built Into the Workflow',
    body: 'Repurposing opportunities are identified during planning rather than after content has already been produced. This helps your team understand how one valuable asset can support multiple relevant content formats.',
  },
  {
    icon: Users,
    title: 'One In-House Team',
    body: 'Framecipher can coordinate content strategy, social media management, paid advertising, SEO, website services, content creation, and related digital marketing work through one in-house team where the selected scope requires it.',
  },
  {
    icon: Globe2,
    title: 'Bangladesh & International Experience',
    body: 'Framecipher is based in Dhaka and works with businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE. Our planning can account for market-specific audiences, campaigns, communication preferences, and publishing requirements.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Choose Framecipher
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Talk to the Framecipher Team
            </PosterButton>
          </div>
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
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
