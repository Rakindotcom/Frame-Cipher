'use client'

import React from 'react'
import {
  Compass,
  Users,
  Sparkles,
  ShoppingBag,
  Globe,
  MessageCircle,
  Store,
  Check,
} from 'lucide-react'

const outcomes = [
  {
    icon: Compass,
    title: 'Increase Brand Discovery',
    paragraphs: [
      'Consistent, relevant content can introduce your business to people who have not encountered your brand before.',
      'We build content around topics and formats that give relevant audiences a reason to discover your account.',
    ],
  },
  {
    icon: Users,
    title: 'Build a Relevant Audience',
    paragraphs: [
      'A large follower count is not useful if the audience has no connection to your business. We consider audience quality alongside follower growth. Depending on your business, useful signals can include:',
    ],
    points: [
      'Relevant profile visits',
      'Repeat engagement',
      'Website actions',
      'Product interest',
      'Inquiries',
      'Leads',
      'Conversions',
    ],
  },
  {
    icon: Sparkles,
    title: 'Strengthen Brand Personality',
    paragraphs: ['TikTok gives businesses more room to show:'],
    points: [
      'People',
      'Processes',
      'Expertise',
      'Personality',
      'Products',
      'Behind-the-scenes activity',
    ],
    closing:
      'We help develop a recognizable content style that fits your brand without forcing an artificial personality.',
  },
  {
    icon: ShoppingBag,
    title: 'Generate Product Interest',
    paragraphs: [
      'Product content can answer questions before a potential customer contacts you. Depending on the business, this may include:',
    ],
    points: [
      'Demonstrations',
      'Tutorials',
      'Product use cases',
      'Comparisons',
      'Features',
      'Benefits',
      'Customer questions',
      'Reviews',
      'UGC',
      'Behind-the-scenes content',
    ],
    closing:
      'The objective is to help viewers understand the product and its relevance to them.',
  },
  {
    icon: Globe,
    title: 'Support Website Traffic & Inquiries',
    paragraphs: [
      'TikTok can become part of a wider customer journey. Where appropriate, we connect content with:',
    ],
    points: [
      'Websites',
      'Landing pages',
      'Product pages',
      'Inquiry channels',
      'Booking pages',
      'Other agreed destinations',
    ],
    closing:
      'Where reliable tracking is available, we can monitor relevant actions beyond views and followers.',
  },
  {
    icon: MessageCircle,
    title: 'Build Community',
    paragraphs: [
      'A strong account should give people a reason to participate.',
      'Questions, discussions, customer feedback, educational content, and recurring topics can help create a stronger relationship between the brand and its audience.',
    ],
  },
  {
    icon: Store,
    title: 'Support Ecommerce Discovery',
    paragraphs: [
      'For ecommerce brands, TikTok content can introduce products through:',
    ],
    points: [
      'Demonstrations',
      'Education',
      'Lifestyle content',
      'Reviews',
      'Creator content',
      'UGC',
      'Product comparisons',
      'Promotional content',
    ],
    closing:
      'Where TikTok Shop is available and relevant, we can incorporate Shop-focused content and creator or affiliate activities into the broader strategy. The exact Shop scope depends on market availability, account eligibility, product requirements, and the agreed service.',
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            What TikTok Management Can Help Your Business Achieve
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            TikTok should have a business purpose beyond collecting views. The exact outcome depends on your market, offer, audience, content quality, conversion system, and other business factors.
          </p>
        </div>

        {/* Modality B Outcomes Grid */}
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
