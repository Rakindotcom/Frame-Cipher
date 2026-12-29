'use client'

import React from 'react'
import Link from 'next/link'
import {
  Video,
  Building2,
  Tv,
  Radio,
  Mic,
  Camera,
  KeyRound,
  Scissors,
  ArrowRight,
} from 'lucide-react'

const hubs = [
  { icon: Video, title: 'Full-Service Video Production', path: '/studio/video-production/', desc: 'End-to-end concept, filming, and post-production in Dhaka.', price: 'from ৳35,000' },
  { icon: Building2, title: 'Corporate Video Production', path: '/studio/corporate-video-production/', desc: 'Brand films, executive interviews, and masterclass productions.', price: 'from ৳48,000' },
  { icon: Tv, title: 'Commercial Video & TVCs', path: '/studio/commercial-video-production/', desc: 'Advertising spots and digital campaign video creative.', price: 'from ৳78,000' },
  { icon: Radio, title: 'Live Streaming Services', path: '/studio/live-streaming/', desc: 'Multi-camera broadcast streaming for webinars and summits.', price: 'from ৳18,000' },
  { icon: Mic, title: 'Podcast Recording Studio', path: '/studio/podcast/', desc: 'Acoustic multi-mic audio & 4K video podcast sessions in Dhaka.', price: 'from ৳8,000' },
  { icon: Camera, title: 'Product Photography', path: '/studio/product-photography/', desc: 'E-commerce white background, lifestyle and campaign visual assets.', price: '৳1,500 / product' },
  { icon: KeyRound, title: 'Studio Space Rental', path: '/studio/rental/', desc: 'Hourly & daily quiet space rental with lighting grid & backdrops.', price: '৳2,000 / hour' },
  { icon: Scissors, title: 'Video Editing & Post-Production', path: '/studio/video-editing/', desc: 'DaVinci color grading, speech noise reduction & short reels cutdowns.', price: 'from ৳9,500' },
]

export default function StudioClusterNav() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Studio Specialization Directories
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
            Production pipelines configured for podcasting, commercial video, e-commerce photography, and post-production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((hub, i) => {
            const Icon = hub.icon
            return (
              <Link
                key={i}
                href={hub.path}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-purple-400 tabular-nums">
                      {hub.price}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold leading-snug tracking-tight text-white">
                    {hub.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
                    {hub.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 border-t border-white/[0.06] pt-4 text-xs font-medium text-purple-400 transition-colors duration-150 group-hover:text-white">
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
