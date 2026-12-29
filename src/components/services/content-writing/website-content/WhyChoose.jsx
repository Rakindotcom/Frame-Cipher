'use client'

import React from 'react'
import {
  Users,
  Target,
  Layers,
  BookOpen,
  ShieldCheck,
  Globe,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const reasons = [
  {
    title: 'One In-House Team',
    icon: Users,
    paragraphs: [
      'Framecipher brings content, SEO, website design, development, and digital marketing capabilities together within one in-house team.',
      'That can make website content projects easier to coordinate when the copy also needs to work with page structure, SEO, design, or development.',
    ],
  },
  {
    title: 'Strategy Before Writing',
    icon: Target,
    paragraphs: ['We do not begin by filling blank pages with paragraphs. We first determine:'],
    items: [
      'What the business offers',
      'Who the page is for',
      'What the page needs to accomplish',
      'What information matters most',
      'What the visitor should do next',
    ],
  },
  {
    title: 'Copy, SEO, Design & Development Can Work Together',
    icon: Layers,
    paragraphs: [
      'Website content does not exist separately from the website.',
      'Page hierarchy, navigation, design, internal links, CTAs, and implementation can all affect how the copy is experienced. Our wider in-house capabilities allow these areas to be coordinated when required.',
    ],
  },
  {
    title: 'Brand Voice Consistency',
    icon: BookOpen,
    paragraphs: [
      'We consider the website as a connected system rather than a collection of independent pages.',
      'That helps maintain consistent terminology, tone, positioning, and messaging across the site.',
    ],
  },
  {
    title: 'Human Review & Client Collaboration',
    icon: ShieldCheck,
    paragraphs: [
      'Your business contains information that may not be available through public research.',
      'We use client-provided information, internal documentation, expert input, product details, customer questions, and other relevant materials where available. This helps the final copy become more specific to the actual business.',
    ],
  },
  {
    title: 'Bangladesh & International Market Experience',
    icon: Globe,
    paragraphs: [
      'Framecipher is based in Dhaka and supports businesses across Bangladesh and international markets, including the US, UK, Australia, Canada, and UAE.',
      'Where relevant, website content can be adapted to local terminology, audience expectations, market context, and language requirements.',
    ],
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Why Choose Framecipher for Website Content Writing
            </h2>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="outline">
              Talk to Our Content Team
            </PosterButton>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {item.items && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-3">
                      {item.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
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
