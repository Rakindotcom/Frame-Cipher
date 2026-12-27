'use client'

import React from 'react'
import {
  Eye,
  Award,
  ShieldCheck,
  Target,
  Briefcase,
  Handshake,
  Check,
} from 'lucide-react'

const outcomes = [
  {
    icon: Eye,
    title: 'Build B2B Visibility',
    paragraphs: [
      'Consistent and relevant LinkedIn content can help your business remain visible within professional audiences.',
      'We build content around your industry, expertise, customers, market, and business priorities.',
    ],
  },
  {
    icon: Award,
    title: 'Strengthen Executive Authority',
    paragraphs: [
      'Founders and executives can use LinkedIn to communicate their expertise, experiences, opinions, and professional perspective.',
      "We turn those insights into structured thought leadership content while keeping the executive's authentic voice central.",
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Build Professional Credibility',
    paragraphs: [
      'Your LinkedIn presence should answer an important question for potential customers: Why should I take this business or professional seriously?',
      'Company information, expertise, case studies, useful content, professional profiles, customer-focused insights, and consistent communication can help reinforce that credibility.',
    ],
  },
  {
    icon: Target,
    title: 'Support Lead Generation',
    paragraphs: [
      'LinkedIn can contribute to the B2B customer journey by helping potential customers understand your expertise before they contact you. We can align content and calls to action with:',
    ],
    points: [
      'Customer questions',
      'Buyer concerns',
      'Service education',
      'Case studies',
      'Industry insights',
      'Website content',
      'Contact opportunities',
      'Sales conversations',
    ],
    closing:
      'Where appropriate, organic LinkedIn management can also work alongside separate paid campaigns and lead-generation activity.',
  },
  {
    icon: Briefcase,
    title: 'Support Recruitment & Employer Brand',
    paragraphs: [
      'LinkedIn can also support recruitment and employer branding. We can create content around:',
    ],
    points: [
      'Company culture',
      'Employee stories',
      'Hiring announcements',
      'Team achievements',
      'Workplace initiatives',
      'Leadership',
      'Professional development',
      'Company milestones',
      'Open positions',
    ],
    closing:
      'The goal is to communicate what your organization is like, not simply announce vacancies.',
  },
  {
    icon: Handshake,
    title: 'Build Industry Relationships',
    paragraphs: [
      'LinkedIn is also a professional relationship-building platform.',
      'Relevant engagement can help your business participate in industry conversations, stay connected with partners, engage with peers, and maintain relationships with potential customers.',
      'We focus on relevant and meaningful interaction rather than indiscriminate networking.',
    ],
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What LinkedIn Management Can Help Your Business Achieve
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            LinkedIn cannot guarantee a specific number of leads, followers, impressions, or sales. But a structured LinkedIn presence can support important business objectives when strategy, content, engagement, and measurement work together.
          </p>
        </div>

        {/* 3-Column Modality B Outcomes Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item, index) => {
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

                  <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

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
