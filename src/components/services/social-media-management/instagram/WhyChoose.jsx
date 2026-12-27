'use client'

import React from 'react'
import {
  Users,
  Layers,
  Clapperboard,
  UserCheck,
  Globe2,
  Lock,
  FileBarChart,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const standards = [
  {
    icon: Users,
    title: 'One In-House Team',
    body: 'Strategy, content creation, video editing, publishing, community management, and reporting can be handled by one in-house team. This keeps communication simpler and allows performance insights to inform future content decisions.',
  },
  {
    icon: Layers,
    title: 'Instagram-Specific Strategy',
    body: "We do not simply copy the same content from Facebook or another platform and publish it on Instagram. Content is adapted to Instagram's formats, audience behavior, visual environment, discovery opportunities, and business objectives.",
  },
  {
    icon: Clapperboard,
    title: 'Reels & Short-Form Video Capability',
    body: 'Reels are an important part of modern Instagram content strategy. Our team can handle concept development, hooks, scripts, editing, captions, visual treatment, covers, and publishing preparation based on your content requirements.',
  },
  {
    icon: UserCheck,
    title: 'Human Review & Approval',
    body: 'Your brand should not publish content that does not match your voice or business standards. Content follows an agreed review and approval workflow before publication.',
  },
  {
    icon: Globe2,
    title: 'Bangladesh & International Experience',
    body: "Framecipher is based in Dhaka and supports businesses in Bangladesh and international markets. For international campaigns, we consider the target audience, market context, language, cultural expectations, competition, and business objectives rather than simply replicating one market's content calendar.",
  },
  {
    icon: Lock,
    title: 'Client-Owned Accounts & Secure Access',
    body: 'Your Instagram account and related business assets should remain under your ownership. We use appropriate account permissions and access workflows rather than unnecessarily requiring clients to share personal passwords.',
  },
  {
    icon: FileBarChart,
    title: 'Clear Reporting & Communication',
    body: 'You should understand what is being created, what is being published, and what the performance data shows. Our reporting focuses on useful account, content, audience, and business insights rather than sending a collection of unexplained metrics.',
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
              Why Choose Framecipher for Instagram Management
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Request a Custom Quote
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
