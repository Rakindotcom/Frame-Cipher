'use client'

import React from 'react'
import { Users, Layers, UserCheck, Globe2, Lock, FileBarChart, Check } from 'lucide-react'
import { AutoLinks } from '../../../seo/AutoLinks'

const standards = [
  {
    icon: Users,
    title: 'One In-House Team',
    body: 'Your Facebook management does not need to move between unrelated freelancers and outsourced teams. Strategy, content, publishing, community management, and reporting can be coordinated through one in-house team.',
  },
  {
    icon: Layers,
    title: 'Facebook-Specific Strategy',
    body: 'Facebook is not Instagram with a different logo. We consider Facebook-specific content formats, customer behavior, Page structure, community interactions, Messenger, reviews, and business goals when building your strategy.',
  },
  {
    icon: UserCheck,
    title: 'Human Review & Approval',
    body: 'We do not treat automation as a replacement for judgment. Content is reviewed for:',
    points: [
      'Brand fit',
      'Accuracy',
      'Tone',
      'Customer relevance',
      'Business context',
      'Publishing readiness',
    ],
    closing: 'Your approval remains part of the workflow where required.',
  },
  {
    icon: Globe2,
    title: 'Bangladesh & International Experience',
    body: 'We understand the differences between managing a Bangladesh-focused Page and communicating with international audiences. We can adapt communication for local and international markets while maintaining your core brand identity.',
  },
  {
    icon: Lock,
    title: 'Client-Owned Accounts & Secure Access',
    body: "Your business should retain ownership of its Facebook Page and relevant business assets. Where access is required, we use the appropriate account permissions and access workflows rather than asking clients to hand over personal passwords. Meta's business tools support role and asset-based access, making structured account management important for businesses working with external teams.",
  },
  {
    icon: FileBarChart,
    title: 'Clear Reporting & Communication',
    body: 'You should know what is being managed and what the numbers mean. We provide clear reporting around agreed metrics, content performance, community activity, and recommended next steps.',
  },
]

export default function WhyChoose() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Choose Framecipher for Facebook Management
          </h2>
        </div>

        {/* 3-Column Modality B Standards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map((standard, index) => {
            const Icon = standard.icon
            return (
              <article
                key={standard.title}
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
                    {standard.title}
                  </h3>

                  <div className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    <AutoLinks
                      currentPath="/services/social-media-management/facebook"
                      allowed={['/services/social-media-management/community-management']}
                    >
                      {standard.body}
                    </AutoLinks>
                  </div>

                  {standard.points && standard.points.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {standard.points.map((point) => (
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

                  {standard.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {standard.closing}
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
