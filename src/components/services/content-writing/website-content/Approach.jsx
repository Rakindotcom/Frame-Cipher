'use client'

import React from 'react'
import {
  Target,
  Users,
  Layout,
  AlignLeft,
  ShieldCheck,
  ArrowRightCircle,
  BookOpen,
  Check,
} from 'lucide-react'

const principles = [
  {
    title: 'Start With the Business Value Proposition',
    icon: Target,
    intro: 'Before writing, we need to understand what the business actually offers and why someone should care.',
    listHeading: 'We look at:',
    items: [
      'Products or services',
      'Target customers',
      'Business model',
      'Key differentiators',
      'Customer problems',
      'Benefits',
      'Competitive positioning',
      'Desired actions',
    ],
    closing: 'Without a clear value proposition, even polished writing can remain vague.',
  },
  {
    title: 'Understand the Audience',
    icon: Users,
    intro: 'Website content should reflect the people it is written for.',
    listHeading: 'We consider:',
    items: [
      'Audience needs',
      'Awareness level',
      'Common questions',
      'Concerns and objections',
      'Buying stage',
      'Industry terminology',
      'Geographic market',
      'Desired action',
    ],
    closing: 'The language should be appropriate for the intended customer rather than written for the business owner.',
  },
  {
    title: 'Give Every Page a Clear Job',
    icon: Layout,
    intro: 'A homepage, About page, service page, and landing page should not all communicate the same information.',
    listHeading: 'For example:',
    items: [
      'A homepage introduces and directs.',
      'An About page builds context and credibility.',
      'A service page explains and helps the visitor evaluate an offer.',
      'A landing page focuses on one specific action.',
      'A product page helps a buyer understand a specific product.',
    ],
    closing: 'Clear page purpose helps prevent unnecessary repetition across the website.',
  },
  {
    title: 'Lead With the Most Important Information',
    icon: AlignLeft,
    intro: 'Website visitors often scan before deciding where to focus. Important information should therefore be easy to find.',
    listHeading: 'We prioritize:',
    items: [
      'Clear headlines',
      'Direct explanations',
      'Shorter sections where appropriate',
      'Descriptive subheadings',
      'Useful lists',
      'Relevant proof',
      'Clear calls to action',
    ],
    closing: 'The objective is not to remove detail. It is to organize detail so the reader can understand it efficiently.',
  },
  {
    title: 'Build Trust With Specific Evidence',
    icon: ShieldCheck,
    intro: 'Generic claims such as "high quality," "professional service," or "customer-focused" rarely differentiate a business on their own.',
    listHeading: 'Where available, stronger credibility can come from:',
    items: [
      'Experience',
      'Certifications',
      'Client examples',
      'Case studies',
      'Testimonials',
      'Results',
      'Processes',
      'Team expertise',
      'Industry knowledge',
      'Original information',
      'First-hand experience',
    ],
    closing: 'We use the evidence available from the business rather than inventing credibility claims.',
  },
  {
    title: 'Make the Next Step Clear',
    icon: ArrowRightCircle,
    intro: 'A visitor should not have to guess what to do after understanding the offer.',
    listHeading: 'The page can guide them toward an appropriate action such as:',
    items: [
      'Requesting a quote',
      'Booking a consultation',
      'Starting a project',
      'Viewing a product',
      'Contacting the business',
      'Exploring a related service',
    ],
    closing: "The CTA should support the page's purpose rather than appear as an unrelated sales message.",
  },
  {
    title: 'Keep the Voice Consistent Across the Site',
    icon: BookOpen,
    intro: 'A website should feel like one brand. We review terminology, tone, messaging, and positioning across pages so that the homepage does not promise something the service pages describe differently.',
    closing: 'This becomes especially important during full-site rewrites and website redesign projects.',
  },
]

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            How We Write Website Content That Works
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, idx) => {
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

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {item.items && (
                    <div className="mt-4">
                      <p className="font-mono text-xs text-zinc-400">{item.listHeading}</p>
                      <ul className="mt-2.5 space-y-2 border-t border-white/[0.06] pt-3">
                        {item.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                            <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                            <span className="leading-snug">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-300">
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
