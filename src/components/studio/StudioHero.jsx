'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '../home/PosterButton'
import StudioHeroVisual from './StudioHeroVisual'
import { TypeMarquee } from '../Kinetic'

const marqueeItems = [
  'Acoustic Soundstage',
  'Cinema 4K Multi-Cam',
  'Ceiling Lighting Grid',
  'DaVinci Resolve Suite',
  'Podcast & Video Production',
  'Product Photography',
  'Matikata ECB Chattar',
  'In-House Production Team',
]

export default function StudioHero() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8 md:pt-36 md:pb-24 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Navigation Header Row */}
        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-6">
          <nav aria-label="Breadcrumb navigation" className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <span className="text-purple-400">Studio</span>
          </nav>
        </div>

        {/* Symmetrical Two-Column Hero Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white">
              Podcast &amp; Video Production{' '}
              <span className="block text-purple-600">
                Studio in Dhaka
              </span>
            </h1>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200 max-w-2xl">
              Your ideas deserve a better frame. <strong className="font-medium text-white">FrameCipher Studio</strong> is
              an in-house podcast, video, and product photography studio at Matikata ECB Chattar, Dhaka. Multi-mic
              recording, 4K multi-camera shoots, studio lighting, and DaVinci Resolve post-production sit under one roof.
              Scope, price, and deliverables are agreed in writing before we roll.
            </p>

            {/* Symmetrical 52px Button Pair */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <PosterButton href="#booking" variant="primary" className="h-[52px]">
                Book a Studio Session
              </PosterButton>
              <PosterButton href="#pricing" variant="outline" className="h-[52px]">
                See Packages and Prices
              </PosterButton>
            </div>

            <p className="text-sm text-zinc-400">Itemised quote in 48 hours.</p>
          </div>

          {/* Right Column: Pure 3D Constellation Visual */}
          <div className="relative flex items-center justify-center">
            <StudioHeroVisual />
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="mt-14 -mx-4 md:-mx-8">
        <TypeMarquee items={marqueeItems} slow />
      </div>
    </section>
  )
}
