'use client'

import React from 'react'
import {
  ShoppingBag,
  Sparkles,
  Utensils,
  MapPin,
  Briefcase,
  Cpu,
  UserCheck,
  Globe,
  Check,
} from 'lucide-react'

const audiences = [
  {
    icon: ShoppingBag,
    title: 'Ecommerce & Product Brands',
    body: 'We create product-focused content that can explain, demonstrate, compare, and contextualize products. This can include product education, demonstrations, UGC, creator content, product storytelling, and lifestyle content.',
  },
  {
    icon: Sparkles,
    title: 'Fashion, Beauty & Lifestyle Brands',
    body: 'Visual categories can use TikTok to demonstrate products, showcase transformations, explain routines, introduce collections, and participate in relevant cultural conversations. We build content around the brand rather than simply copying trending formats.',
  },
  {
    icon: Utensils,
    title: 'Food & Hospitality Businesses',
    body: 'Restaurants, cafes, hotels, food brands, and hospitality businesses can use short-form video to showcase:',
    points: [
      'Products',
      'Experiences',
      'Locations',
      'People',
      'Menus',
      'Customer moments',
      'Behind-the-scenes activity',
    ],
    closing: 'Local context can be especially important for these businesses.',
  },
  {
    icon: MapPin,
    title: 'Local Businesses',
    body: 'TikTok can support awareness for businesses serving a defined geographic market. We can develop location-relevant content around:',
    points: [
      'Products',
      'Services',
      'Customer questions',
      'Team expertise',
      'Local interests',
      'Local offers',
      'Location-specific experiences',
    ],
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    body: 'Service businesses often need to explain something before a customer feels ready to contact them. TikTok can help turn complex services into understandable short-form content through:',
    points: [
      'Educational videos',
      'FAQs',
      'Demonstrations',
      'Problem-and-solution content',
      'Expert commentary',
      'Customer questions',
    ],
  },
  {
    icon: Cpu,
    title: 'SaaS & Technology Businesses',
    body: 'Technology brands can simplify complex ideas through:',
    points: [
      'Tutorials',
      'Product demonstrations',
      'Use cases',
      'Founder content',
      'Industry commentary',
      'Educational videos',
      'Feature explanations',
    ],
  },
  {
    icon: UserCheck,
    title: 'Creator-Led & Personal Brands',
    body: "Founders, consultants, creators, coaches, experts, and public-facing professionals often need a content system built around their knowledge and personality. We can help turn expertise into repeatable content formats while maintaining the person's authentic voice.",
  },
  {
    icon: Globe,
    title: 'International Businesses',
    body: 'Framecipher supports businesses targeting audiences beyond Bangladesh. International TikTok management can be adapted around:',
    points: [
      'Target-market language',
      'Local terminology',
      'Cultural references',
      'Audience expectations',
      'Local trends',
      'Publishing windows',
      'Product positioning',
      'Calls to action',
      'Business goals',
    ],
    closing: 'We do not simply publish Bangladesh-focused content to an international audience.',
  },
]

export default function WhoFor() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Who Our TikTok Management Service Is For
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Our TikTok management service can be adapted to different business models, audiences, and content requirements.
          </p>
        </div>

        {/* Modality B Audience Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, index) => {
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

                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {item.body}
                  </p>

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
