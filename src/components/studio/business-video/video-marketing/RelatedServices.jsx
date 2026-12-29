'use client'

import Link from 'next/link'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { SectionIntro } from '../../../Kinetic'

const related = [
  { label: 'Social media video production in Dhaka', href: '/studio/social-media-video-production/' },
  { label: 'Commercial video and TVC production in Dhaka', href: '/studio/commercial-video-production/' },
  { label: 'Promotional video production in Dhaka', href: '/studio/promotional-video-production/' },
  { label: 'Corporate video production in Dhaka', href: '/studio/corporate-video-production/' },
  { label: 'Full-service video production in Dhaka', href: '/studio/video-production/' },
  { label: 'Back to FrameCipher Studio in Dhaka (hub)', href: '/studio/' },
]

export default function RelatedServices() {
  return (
    <section id="related-services" className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Keep Exploring"
          title="Related Studio Services"
          index="08"
        >
          Format-specific scopes and supporting pipelines for your video marketing.
        </SectionIntro>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#121214] p-5 md:p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              <span className="font-heading text-sm md:text-base font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors">
                {item.label}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-frame-accent transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 md:p-8">
          <p className="text-sm font-medium text-zinc-300">
            Not sure which service fits? Message the team on WhatsApp at +880 1768-146650 with your funnel goal
            and deadline for scoping guidance and an itemised quote.
          </p>
          <a
            href="https://wa.me/8801768146650"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-purple-500"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}
