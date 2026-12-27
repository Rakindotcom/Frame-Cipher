'use client'

import React from 'react'
import {
  Users,
  Mic,
  Briefcase,
  UserCheck,
  Globe2,
  Lock,
  FileBarChart,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const standards = [
  {
    icon: Users,
    title: 'One In-House Team',
    body: 'Strategy, content creation, design, video editing where required, publishing, engagement, and reporting can be coordinated through one in-house team. This keeps communication simpler and allows performance insights to influence future content decisions.',
  },
  {
    icon: Mic,
    title: 'Executive Voice Development',
    body: "Executive content should not sound like generic corporate marketing. We build content around the executive's actual expertise, experiences, opinions, stories, and communication style. Every ghostwritten post goes through an agreed review process before publication.",
  },
  {
    icon: Briefcase,
    title: 'B2B-Focused Content Strategy',
    body: 'LinkedIn requires a different content approach from consumer-focused social platforms. We build content around professional audiences, industry expertise, business problems, buyer questions, credibility, and relationship building.',
  },
  {
    icon: UserCheck,
    title: 'Human Review & Approval',
    body: 'Your company and executives should have control over what gets published. Content follows an agreed review and approval workflow before publication. This is particularly important for executive thought leadership, technical subjects, confidential information, and industry-sensitive topics.',
  },
  {
    icon: Globe2,
    title: 'Bangladesh & International Experience',
    body: 'Framecipher is based in Dhaka and supports businesses in Bangladesh and international markets. For international LinkedIn management, we consider:',
    points: [
      'Target market',
      'Audience',
      'Industry',
      'Language',
      'Cultural context',
      'Professional communication norms',
      'Competitor landscape',
      'Business objectives',
    ],
    closing: 'We do not assume that one content style works equally well in every market.',
  },
  {
    icon: Lock,
    title: 'Client-Owned Accounts & Secure Access',
    body: 'Your LinkedIn accounts and business assets should remain under your ownership. We use appropriate account permissions and access workflows rather than unnecessarily requiring clients to share personal passwords.',
  },
  {
    icon: FileBarChart,
    title: 'Clear Reporting & Communication',
    body: 'You should understand what is being created, what is being published, what is performing, and what we recommend changing. Our reporting focuses on useful insights rather than presenting a collection of disconnected social-media numbers.',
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
              Why Choose Framecipher for LinkedIn Management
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

                  {item.points && item.points.length > 0 && (
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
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
