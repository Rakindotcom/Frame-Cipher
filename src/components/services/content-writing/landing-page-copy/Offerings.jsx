'use client'

import React from 'react'
import {
  Search,
  Target,
  Layout,
  Sparkles,
  ShieldCheck,
  MousePointerClick,
  Link2,
  Globe,
  GitCompare,
  Check,
} from 'lucide-react'

const offerings = [
  {
    title: 'Conversion Research & Audience Understanding',
    icon: Search,
    intro: [
      'Good landing page copy starts before the first sentence is written.',
      'We review the offer, target audience, campaign context, customer concerns, and available evidence to understand what the page needs to communicate.',
    ],
    listHeading: 'What we can cover:',
    items: [
      'Audience and buyer research',
      'Customer pain points and motivations',
      'Offer analysis',
      'Competitor landing-page review',
      'Existing page and copy review',
      'Customer language and objections',
      'Conversion goal definition',
      'Traffic-source analysis',
    ],
    closing: 'Where customer research, reviews, sales calls, or other first-party information is available, we use it to make the messaging more specific.',
  },
  {
    title: 'Offer & Value Proposition Messaging',
    icon: Target,
    intro: ['Visitors should understand what you are offering and why it matters without having to decode the page.'],
    listHeading: 'We clarify:',
    items: [
      'What the offer is',
      'Who it is for',
      'The problem it addresses',
      'Key benefits',
      'Differentiators',
      'Supporting features',
      'Expected next step',
      'Relevant risk-reduction information',
    ],
    closing: 'The final message depends on the offer and audience rather than forcing every business into the same copywriting formula.',
  },
  {
    title: 'Headline, Subheadline & Hero Copy',
    icon: Layout,
    intro: ['The opening section establishes whether the visitor is in the right place.'],
    listHeading: 'We write and refine:',
    items: [
      'Headlines',
      'Subheadlines',
      'Supporting hero copy',
      'Primary CTA messaging',
      'Value propositions',
      'Offer summaries',
      'Trust or reassurance microcopy',
    ],
    closing: "The hero should quickly connect the visitor's expectation with the offer on the page.",
  },
  {
    title: 'Benefit-Led Page Copy',
    icon: Sparkles,
    intro: [
      'Features explain what a product or service includes. Benefits explain why those features matter to the person considering the offer.',
      'We structure the copy around the benefits most relevant to the campaign while keeping technical or detailed information where it supports the decision.',
    ],
    listHeading: 'This can include:',
    items: [
      'Problem and solution sections',
      'Benefits',
      'Features',
      'Use cases',
      'Outcomes',
      'Process explanations',
      'Offer details',
      'Service inclusions',
      'Product information',
    ],
  },
  {
    title: 'Objection Handling & Trust Messaging',
    icon: ShieldCheck,
    intro: [
      'Visitors may hesitate because of price, risk, complexity, credibility, timing, fit, implementation, or other concerns.',
      'We identify the objections relevant to the offer and place answers where they support the decision.',
    ],
    listHeading: 'Depending on the business, this can include:',
    items: [
      'Testimonials',
      'Reviews',
      'Case studies',
      'Client logos',
      'Credentials',
      'Guarantees',
      'Policies',
      'Certifications',
      'Product information',
      'FAQs',
      'Risk-reversal messaging',
    ],
    closing: 'We only use claims and proof that the business can substantiate.',
  },
  {
    title: 'CTA & Microcopy',
    icon: MousePointerClick,
    intro: ['A CTA should tell visitors what happens next.'],
    listHeading: 'We write and recommend:',
    items: [
      'Primary CTA text',
      'Secondary microcopy where appropriate',
      'Form guidance',
      'Button-supporting text',
      'Booking instructions',
      'Confirmation expectations',
      'Trust or reassurance copy',
      'CTA placement and repetition',
    ],
    closing: 'The CTA language depends on the action. For example, “Book a Consultation” communicates something different from “Start Free Trial” or “Get Your Quote.”',
  },
  {
    title: 'Message Match With Ads & Traffic Sources',
    icon: Link2,
    intro: [
      'When a visitor clicks an ad, email, social post, or campaign link, they arrive with an expectation. The landing page should make that expectation easy to recognize.',
    ],
    listHeading: 'We review the relevant traffic source and align the landing page with:',
    items: [
      'Campaign message',
      'Ad headline',
      'Ad offer',
      'Audience',
      'Search or social intent',
      'Promotional angle',
      'Product or service being promoted',
      'Desired conversion action',
    ],
    closing: 'This is particularly useful for businesses running Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads, email campaigns, or other targeted traffic.',
  },
  {
    title: 'SEO-Aware Structure & On-Page Recommendations',
    icon: Globe,
    intro: ['Not every landing page needs to function as an organic search page.'],
    listHeading: 'For campaign landing pages where search visibility matters, we can provide SEO-aware recommendations around:',
    items: [
      'Search intent',
      'Primary topic',
      'Relevant terminology',
      'Heading structure',
      'Page title',
      'Meta description',
      'Content hierarchy',
      'Internal links where appropriate',
      'FAQ opportunities',
      'Search-focused wording',
    ],
    closing: 'The primary conversion goal remains central.',
  },
  {
    title: 'A/B Test Variants & Copy Optimization',
    icon: GitCompare,
    intro: [
      'A first draft is not always the final version. Where enough traffic and an appropriate testing setup exist, we can create copy variants for structured experimentation.',
    ],
    listHeading: 'Possible test elements include:',
    items: [
      'Headlines',
      'Subheadlines',
      'CTAs',
      'Benefit sections',
      'Offer framing',
      'Objection-handling sections',
      'Form-supporting copy',
      'Proof placement',
      'Section order',
    ],
    closing: 'Testing should be based on a clear hypothesis and actual campaign data rather than random changes.',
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
            What Our Landing Page Copywriting Service Includes
          </h2>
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

                  {item.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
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
