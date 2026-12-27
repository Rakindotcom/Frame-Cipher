'use client'

import React from 'react'
import { ShieldCheck, MessageCircle, Star, MapPin, Users, Check } from 'lucide-react'

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Build Trust Before the Purchase',
    paragraphs: [
      'Potential customers may check your Facebook Page before contacting or buying from you.',
      'Recent content, clear business information, useful responses, reviews, and consistent branding can help answer an important question: Is this business active and trustworthy?',
      'Your Page should make that decision easier.',
    ],
  },
  {
    icon: MessageCircle,
    title: 'Manage Customer Questions & Messenger',
    paragraphs: ['Customers often want answers before they buy. They may ask about:'],
    points: [
      'Price',
      'Availability',
      'Location',
      'Delivery',
      'Services',
      'Product details',
      'Business hours',
      'Support',
    ],
    closing:
      'A consistent response process can reduce unnecessary friction between interest and inquiry.',
  },
  {
    icon: Star,
    title: 'Monitor Reviews & Reputation',
    paragraphs: [
      'Reviews and public conversations contribute to the overall impression of your business.',
      'Professional responses can show that your business pays attention to customers, including when feedback is negative.',
      'We help monitor these interactions and escalate issues that require your internal team.',
    ],
  },
  {
    icon: MapPin,
    title: 'Improve Local Discovery',
    paragraphs: [
      'For local businesses, your Facebook presence can support customer discovery alongside your website, Google Business Profile, Maps presence, and other local channels.',
      'Clear business information, relevant content, location details, and consistent branding help create a stronger local presence.',
    ],
  },
  {
    icon: Users,
    title: 'Build Community Where It Fits',
    paragraphs: [
      'Some businesses benefit from an active Facebook community. Others do not.',
      'We assess whether a Group, recurring discussion, customer community, or other Facebook feature fits your business before adding it to the strategy.',
    ],
  },
]

export default function WhyMatters() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why Facebook Management Still Matters for Businesses
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Facebook is no longer simply a place to publish promotional posts. For many businesses, it functions as a trust, communication, discovery, and community channel.
          </p>
        </div>

        {/* Modality B Card Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <article
                key={reason.title}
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
                    {reason.title}
                  </h3>

                  <div className="mt-3 space-y-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {reason.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {reason.points && reason.points.length > 0 && (
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">
                      {reason.points.map((point) => (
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

                  {reason.closing && (
                    <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm font-normal leading-relaxed text-zinc-300">
                      {reason.closing}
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
