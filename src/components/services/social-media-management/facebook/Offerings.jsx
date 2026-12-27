'use client'

import React from 'react'
import {
  Settings2,
  Search,
  Palette,
  Clapperboard,
  MessageSquare,
  Send,
  Star,
  ShieldAlert,
  BarChart3,
  Check,
} from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const offerings = [
  {
    icon: Settings2,
    title: 'Facebook Page Strategy & Optimization',
    intro:
      'We start with the Page itself. A poorly structured Page can create unnecessary friction before a customer ever contacts your business. We review the information customers see and the operational setup behind the Page.',
    listLabel: 'Our Page optimization can include:',
    bullets: [
      'Facebook Page audit',
      'Business category review',
      'Page name and username recommendations',
      'Page URL and vanity URL review',
      'About section optimization',
      'Business description and service information',
      'Contact information',
      'Location and operating hours',
      'Call-to-action setup',
      'Profile and cover image recommendations',
      'Services and business information',
      'Page information consistency',
      'Basic Facebook Page SEO',
      'Local discoverability improvements',
      'Content structure recommendations',
      'Messenger readiness',
      'Page access and role review',
      'Meta Business Suite workflow coordination',
      'Basic Page health and restriction checks',
    ],
    closing:
      'Where appropriate, we also review whether your Page information is consistent across your website and other business profiles. We do not use keyword stuffing or artificial tactics. The goal is to make your Page clearer for both people and the platforms that interpret your business information.',
    ctaLabel: 'Get Your Facebook Page Audited',
  },
  {
    icon: Search,
    title: 'Facebook Page SEO & Discoverability',
    intro:
      'Facebook search visibility starts with a clear business identity. We review the parts of your Page that help customers understand what you offer and where you operate.',
    listLabel: 'This may include:',
    bullets: [
      'Business category',
      'Page name',
      'Username',
      'About information',
      'Services',
      'Location information',
      'Contact details',
      'Relevant business terminology',
      'Content topics',
      'Local business signals',
      'Consistency across important business information',
    ],
    closing:
      'For Bangladesh businesses, we can also consider Bangla and English communication where it makes sense for the target audience. Facebook Page SEO is not the same as traditional website SEO. We treat it as part of your broader social presence and customer discovery strategy.',
  },
  {
    icon: Palette,
    title: 'Content Strategy & Content Creation',
    intro:
      'Good Facebook management needs more than a posting schedule. We build content around your business, audience questions, customer journey, and brand voice.',
    listLabel: 'Depending on your plan, content may include:',
    bullets: [
      'Educational posts',
      'Product or service content',
      'Promotional posts',
      'Customer FAQs',
      'Tips and how-to content',
      'Brand stories',
      'Customer testimonials',
      'Social proof',
      'Behind-the-scenes content',
      'Product features',
      'Customer-focused posts',
      'Seasonal content',
      'Event-related content',
      'Company announcements',
      'Community-focused content',
      'Offer and campaign content',
    ],
    secondaryLabel: 'We can also develop:',
    secondaryBullets: [
      'Branded graphics',
      'Carousels',
      'Short-form videos',
      'Reels',
      'Story creatives',
      'Captions',
      'Content hooks',
      'Calls to action',
      'Relevant hashtag planning',
    ],
    closing:
      'Every content calendar is planned around your business priorities rather than filling empty posting slots.',
  },
  {
    icon: Clapperboard,
    title: 'Facebook Reels, Stories & Feed Content',
    intro:
      'Facebook users do not interact with every format in the same way. We plan content across the formats that make sense for your audience and goals.',
    listLabel: 'This can include:',
    bullets: [
      'Feed content for education, announcements, product information, offers, social proof, and brand communication.',
      'Reels for short-form education, product demonstrations, behind-the-scenes content, trends, and attention-focused creative.',
      'Stories for timely updates, offers, questions, reminders, polls, events, and lighter daily communication.',
    ],
    closing:
      'The objective is not to publish every format simply because it exists. We choose formats based on the content idea, audience, business goal, and available creative assets.',
  },
  {
    icon: MessageSquare,
    title: 'Community & Customer Service Management',
    intro:
      'Your Facebook Page is also a customer communication channel. We help manage the conversations that happen around your content and Page.',
    listLabel: 'Our community management may include:',
    bullets: [
      'Comment monitoring',
      'Comment responses',
      'Messenger monitoring',
      'Customer question handling',
      'Basic product or service information',
      'Conversation follow-up',
      'Lead or inquiry escalation',
      'Service issue escalation',
      'Community engagement',
      'Relevant audience interactions',
      'Spam identification',
      'Sensitive conversation escalation',
    ],
    closing:
      'We follow an agreed brand voice and escalation process. When a question requires information or authority outside the agreed scope, we escalate it to the appropriate person on your team instead of guessing.',
  },
  {
    icon: Send,
    title: 'Messenger Workflow & Inquiry Management',
    intro:
      'Messenger can become an important part of the customer journey for many Facebook-led businesses.',
    listLabel: 'We help establish a practical workflow for:',
    bullets: [
      'Common customer questions',
      'Product or service inquiries',
      'Pricing questions',
      'Availability questions',
      'Location and business-hour questions',
      'Lead or inquiry escalation',
      'Follow-up requirements',
      'Sensitive customer issues',
      'Internal handoff',
    ],
    closing:
      'Where automation is appropriate, we can help structure the workflow around your existing business process. We do not promise that every message becomes a sale. The goal is to make customer communication more consistent, useful, and easier for your team to manage.',
  },
  {
    icon: Star,
    title: 'Comment & Review Management',
    intro:
      'Public comments and reviews can influence how potential customers perceive your business. We monitor relevant interactions and help maintain a professional response process.',
    listLabel: 'This can include:',
    bullets: [
      'Positive review responses',
      'Negative review responses',
      'Customer concern handling',
      'Comment responses',
      'Spam comment management',
      'Repetitive promotional comments',
      'Sensitive conversations',
      'Escalation of serious complaints',
      'Review monitoring',
      'Response consistency',
    ],
    closing:
      'We do not use fake reviews or manufactured engagement. The goal is to help your Page maintain a credible public presence while giving genuine customer feedback the right attention.',
  },
  {
    icon: ShieldAlert,
    title: 'Facebook Page Moderation',
    intro:
      'Active Pages need moderation. We can monitor and manage content that falls within your agreed moderation policy, including:',
    bullets: [
      'Spam',
      'Promotional spam',
      'Repetitive comments',
      'Abusive comments',
      'Inappropriate content',
      'Suspicious activity',
      'Off-topic discussions',
      'Potentially harmful interactions',
      'Comments requiring internal escalation',
    ],
    closing:
      'Moderation rules are defined around your brand and business requirements. Where an issue involves a platform policy, account restriction, or decision by Meta, we can identify the issue and guide the appropriate next step. We do not guarantee that Meta will approve an appeal or remove a restriction.',
  },
  {
    icon: BarChart3,
    title: 'Performance Tracking & Reporting',
    intro:
      'Posting without reviewing performance makes optimization difficult. We track relevant Facebook performance data and use it to improve future content and management decisions.',
    listLabel: 'Depending on your plan, reporting can include:',
    bullets: [
      'Reach',
      'Engagement',
      'Reactions',
      'Comments',
      'Shares',
      'Video performance',
      'Page activity',
      'Message activity',
      'Response performance',
      'Top-performing content',
      'Underperforming content',
      'Audience trends',
      'Content format performance',
      'Monthly observations',
      'Recommended next actions',
    ],
    closing:
      'The focus is not on vanity numbers alone. We look at what the data tells us about content, audience behavior, customer interaction, and future opportunities.',
    ctaLabel: 'Request a Monthly Management Plan',
  },
]

export default function Offerings() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What Our Facebook Management Service Includes
          </h2>
        </div>

        {/* 3-Column Modality B Capability Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  {/* Bare Deep Purple Lucide Icon + Sequence Index */}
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

                  {/* Solid White H3 */}
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>

                  {/* Intro Copy */}
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.intro}
                  </p>

                  {/* Primary Deliverables Checklist */}
                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    {item.listLabel && (
                      <p className="mb-3 font-mono text-xs text-zinc-400">{item.listLabel}</p>
                    )}
                    <ul className="space-y-2">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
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
                  </div>

                  {/* Secondary Deliverables Checklist (Creative Formats) */}
                  {item.secondaryBullets && item.secondaryBullets.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      {item.secondaryLabel && (
                        <p className="mb-3 font-mono text-xs text-zinc-400">
                          {item.secondaryLabel}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {item.secondaryBullets.map((asset, cIdx) => (
                          <li
                            key={cIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-zinc-200"
                          >
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{asset}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Closing Context Prose */}
                  {item.closing && (
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {item.closing}
                    </p>
                  )}
                </div>

                {/* Action Button Where Specified */}
                {item.ctaLabel && (
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <PosterButton
                      href="/contact"
                      variant="outline"
                      className="w-full justify-center"
                    >
                      {item.ctaLabel}
                    </PosterButton>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
