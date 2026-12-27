'use client'

import React from 'react'
import { Compass, Heart, ShieldCheck, MessageSquare, ShoppingBag, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const outcomes = [
  {
    icon: Compass,
    title: 'Increase Content Discovery',
    paragraphs: [
      'A combination of relevant content, original creative work, strong topics, profile optimization, and consistent publishing can create more opportunities for people to discover your account.',
      'We use different formats for different discovery opportunities rather than relying on one content type.',
    ],
  },
  {
    icon: Heart,
    title: 'Build Audience Engagement',
    paragraphs: [
      'Useful and relevant content gives people reasons to interact with your brand. Depending on the content and audience, we can create opportunities for:',
    ],
    points: [
      'Comments',
      'Shares',
      'Saves',
      'Story interactions',
      'Replies',
      'DMs',
      'Community conversations',
    ],
    closing:
      'The goal is meaningful audience activity, not engagement numbers without business context.',
  },
  {
    icon: ShieldCheck,
    title: 'Strengthen Brand Trust',
    paragraphs: [
      'A well-managed Instagram profile can help potential customers understand your business before they contact you.',
      'Consistent visuals, useful content, customer feedback, product information, behind-the-scenes content, and responsive communication can all contribute to a stronger customer experience.',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Generate DMs & Inquiries',
    paragraphs: [
      'Your Instagram profile should make it clear how an interested person can take the next step.',
      'We can structure content, CTAs, Stories, profile information, and community management around common customer questions and inquiry opportunities.',
      'Where appropriate, qualified inquiries can be escalated to your sales or customer-service team.',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'Support Ecommerce & Product Discovery',
    paragraphs: [
      'Instagram can help customers discover products, understand how they work, compare options, and see how other customers use them.',
      'For ecommerce brands, we build content around product education, demonstrations, social proof, launches, promotions, UGC, and purchase-related questions.',
    ],
  },
]

export default function Outcomes() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header + CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              What Instagram Management Can Help Your Business Achieve
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Instagram performance depends on your market, audience, offer, content quality, account history, competition, and other factors.
            </p>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
              Our role is to build a structured management system that supports measurable business objectives without promising outcomes the platform cannot guarantee.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/contact" variant="primary">
              Discuss Your Instagram Strategy
            </PosterButton>
          </div>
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
