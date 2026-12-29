'use client'

import React from 'react'
import {
  Home,
  Building2,
  Briefcase,
  MessageSquare,
  RefreshCw,
  Layers,
  Check,
} from 'lucide-react'

const offerings = [
  {
    title: 'Homepage Content Writing',
    icon: Home,
    intro: ['Your homepage introduces the business and helps visitors understand where they are and what you offer.'],
    listHeading: 'We can develop:',
    items: [
      'Hero headline and supporting copy',
      'Value proposition',
      'Audience positioning',
      'Key benefits',
      'Service or product summaries',
      'Trust and credibility sections',
      'Differentiation messaging',
      'Supporting section copy',
      'Calls to action',
      'FAQ content where appropriate',
    ],
    closing: 'The homepage should give visitors a clear reason to continue exploring the website without trying to explain everything at once.',
  },
  {
    title: 'About Page Writing',
    icon: Building2,
    intro: [
      "An About page should do more than repeat the company's history.",
      'We develop About page content around the information that helps your audience understand and trust the business.',
    ],
    listHeading: 'This can include:',
    items: [
      'Brand story',
      'Company background',
      'Founder or leadership story',
      'Experience and expertise',
      'Values and principles',
      'Approach to the work',
      'Differentiators',
      'Team introductions',
      'Relevant credibility signals',
    ],
    closing: 'Where genuine experience, client knowledge, or first-hand information is available, we use it to make the content more specific and credible.',
  },
  {
    title: 'Service Page Writing',
    icon: Briefcase,
    intro: ['A service page needs to explain a specific offer clearly enough for the visitor to evaluate it.'],
    listHeading: 'We can structure service pages around:',
    items: [
      'What the service is',
      'Who it is for',
      'Problems it addresses',
      'Benefits and outcomes',
      "What's included",
      'How the process works',
      'Relevant proof or credibility',
      'Common objections',
      'FAQs',
      'Calls to action',
    ],
    closing: 'The objective is to help the right visitor understand the service and take the appropriate next step.',
  },
  {
    title: 'Brand Voice & Messaging',
    icon: MessageSquare,
    intro: ['A website should sound like one business, not a collection of pages written by different people at different times.'],
    listHeading: 'We can help establish or refine:',
    items: [
      'Voice and tone',
      'Core messaging',
      'Brand terminology',
      'Value proposition',
      'Key differentiators',
      'Audience language',
      'Messaging hierarchy',
      'Cross-page consistency',
    ],
    closing: 'This is particularly useful when several pages need to be rewritten or when a business has changed its positioning.',
  },
  {
    title: 'Website Rewrites & Content Refresh',
    icon: RefreshCw,
    intro: ['Existing website content does not always need to be replaced completely.'],
    listHeading: 'We can review existing pages and determine whether they need:',
    items: [
      'Minor copy improvements',
      'Structural changes',
      'Section rewrites',
      'A complete page rewrite',
      'Updated messaging',
      'Better differentiation',
      'New or missing information',
      'Stronger calls to action',
      'Cross-page consistency improvements',
    ],
    closing: 'The approach depends on the condition and purpose of the existing content.',
  },
  {
    title: 'Supporting Website Pages',
    icon: Layers,
    intro: ['Depending on the project, we can also write or improve supporting pages such as:'],
    listHeading: 'Additional website pages:',
    items: [
      'Landing pages',
      'Product and category pages',
      'Location pages',
      'Pricing pages',
      'FAQ pages',
      'Contact page copy',
      'Portfolio pages',
      'Case study pages',
      'Team and founder bios',
      'Other business-critical website sections',
    ],
    closing: 'The exact scope is defined during project discovery.',
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Website Content Writing Service Includes
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Every website page has a different role. We plan and write the content around that role instead of applying the same template to every page.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {offerings.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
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

                  <h3 className="mt-6 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {item.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-5 font-mono text-xs text-zinc-400">
                    {item.listHeading}
                  </p>

                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
                    {item.items.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs sm:text-sm font-normal text-zinc-200"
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

                  <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.closing}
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
