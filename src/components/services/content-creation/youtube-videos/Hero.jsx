'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ChevronRight,
  Play,
  SkipForward,
  Volume2,
  Subtitles,
  Settings,
  Maximize,
  ThumbsUp,
  Share2,
  CheckCircle2,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const featuredVideos = [
  {
    id: '3MR8SvdrMkU',
    title: 'Industry Masterclass & Deep Dive — 4K Multi-Cam Studio Session',
    thumbnail: '/images/video-thumbnails/long-03.webp',
    duration: '18:42',
    elapsed: '04:18',
    progress: '28%',
    format: 'Studio Podcast · 4K',
  },
  {
    id: 'j5r_HVWKnAA',
    title: 'Executive Thought Leadership & Strategy Interview',
    thumbnail: '/images/video-thumbnails/long-01.webp',
    duration: '14:15',
    elapsed: '02:45',
    progress: '21%',
    format: 'Executive Interview · 4K',
  },
  {
    id: 'bqdK_EifW8k',
    title: 'Brand Vision & Documentary Film — Full Feature',
    thumbnail: '/images/video-thumbnails/long-02.webp',
    duration: '11:30',
    elapsed: '03:12',
    progress: '31%',
    format: 'Brand Documentary · 4K',
  },
]

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const currentVideo = featuredVideos[activeIndex]

  const handleSelectVideo = (idx) => {
    setActiveIndex(idx)
    setIsPlaying(true)
  }

  return (
    <section className="relative overflow-hidden bg-[#09090B] px-4 pb-20 pt-28 sm:px-6 md:px-8 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
        >
          <Link href="/" className="shrink-0 transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
          <Link href="/services" className="shrink-0 transition-colors hover:text-white">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
          <Link
            href="/services/content-creation"
            className="shrink-0 transition-colors hover:text-white"
          >
            Content Creation
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
          <span className="shrink-0 font-medium text-purple-600">YouTube Video Production</span>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              YouTube Video Production{' '}
              <span className="text-purple-600">Service in Bangladesh</span>
            </h1>

            <p className="mt-6 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Long-form YouTube content needs more than a camera and an editing timeline. It needs clear structure, strong production, clean audio, purposeful pacing, and visuals that keep the viewer engaged.
            </p>

            <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Framecipher provides YouTube video production services for businesses in Bangladesh and international clients across the USA, UK, Australia, Canada, and UAE. We handle the production from content structure and scripting through filming, editing, thumbnail production, and final delivery.
            </p>

            <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Whether you need a founder video, educational series, interview, product demonstration, corporate video, or recurring YouTube content, we build the production around your format, audience, and business goal.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PosterButton href="/contact" variant="primary" className="h-[52px]">
                Get a Free YouTube Video Production Consultation
              </PosterButton>
              <PosterButton href="/projects#long-video-work" variant="outline" className="h-[52px]">
                View Our YouTube Video Portfolio
              </PosterButton>
            </div>
          </div>

          {/* Right Realistic YouTube Watch Player */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F0F0F] shadow-2xl">
              {/* 16:9 YouTube Video Viewport */}
              <div className="relative aspect-video w-full bg-black">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                    title={currentVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`Play YouTube video: ${currentVideo.title}`}
                    className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                  >
                    <img
                      src={currentVideo.thumbnail}
                      alt={currentVideo.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />

                    {/* Subtle bottom vignette strictly for player chrome legibility */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Authentic YouTube Red Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-[68px] items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-xl transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#E60000]">
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Realistic YouTube Player Scrubber & Controls */}
                    <div className="absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-1">
                      {/* Progress Bar */}
                      <div className="relative h-1 w-full rounded-full bg-white/25">
                        <div
                          className="h-full rounded-full bg-[#FF0000]"
                          style={{ width: currentVideo.progress }}
                        />
                        <span
                          className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#FF0000] shadow"
                          style={{ left: currentVideo.progress }}
                          aria-hidden="true"
                        />
                      </div>

                      {/* Control Row */}
                      <div className="mt-2 flex items-center justify-between text-white/90">
                        <div className="flex items-center gap-3">
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                          <SkipForward className="h-4 w-4" aria-hidden="true" />
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                          <span className="font-mono text-[11px] tabular-nums text-white/90">
                            {currentVideo.elapsed} / {currentVideo.duration}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Subtitles className="h-4 w-4" aria-hidden="true" />
                          <Settings className="h-4 w-4" aria-hidden="true" />
                          <Maximize className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Realistic YouTube Video Metadata & Channel Bar */}
              <div className="border-t border-white/[0.08] bg-[#121214] p-4 sm:p-5">
                <h2 className="font-heading text-sm font-medium leading-snug text-white sm:text-base line-clamp-1">
                  {currentVideo.title}
                </h2>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/[0.12] bg-[#09090B] p-1.5">
                      <img
                        src="/logo.webp"
                        alt="Frame Cipher logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-medium text-white">
                        <span>Frame Cipher Studio</span>
                        <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      </div>
                      <div className="text-xs text-zinc-400">{currentVideo.format}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/[0.08] px-3 text-xs font-medium text-zinc-200">
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Like</span>
                    </span>
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/[0.08] px-3 text-xs font-medium text-zinc-200">
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Share</span>
                    </span>
                  </div>
                </div>

                {/* Real Production Queue Switcher */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.08] pt-3.5">
                  {featuredVideos.map((vid, idx) => {
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => handleSelectVideo(idx)}
                        className={`group flex items-center gap-2 rounded-lg border p-1.5 text-left transition-colors duration-200 min-h-[44px] ${
                          isActive
                            ? 'border-purple-600 bg-[#18181B]'
                            : 'border-white/[0.08] bg-[#09090B] hover:border-white/[0.16]'
                        }`}
                      >
                        <img
                          src={vid.thumbnail}
                          alt={vid.title}
                          className="h-9 w-14 shrink-0 rounded object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[11px] font-medium text-white">
                            {vid.format.split(' · ')[0]}
                          </div>
                          <div className="font-mono text-[10px] tabular-nums text-zinc-400">
                            {vid.duration}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
