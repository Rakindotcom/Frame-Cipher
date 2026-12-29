'use client'

import React, { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  X,
  ArrowRight,
} from 'lucide-react'
import { barishalEventProjects } from '../../data/eventProjects'

export default function StudioEventCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [touchStartX, setTouchStartX] = useState(null)
  const [modalTouchStartX, setModalTouchStartX] = useState(null)
  const thumbnailScrollRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const activeProject = barishalEventProjects[currentIndex]
  const total = barishalEventProjects.length

  // Autoplay timer
  useEffect(() => {
    if (!isPlaying || lightboxOpen) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPlaying, lightboxOpen, total])

  // Center active thumbnail in track
  useEffect(() => {
    if (!thumbnailScrollRef.current) return
    const container = thumbnailScrollRef.current
    const activeThumb = container.querySelector(`[data-thumb-index="${currentIndex}"]`)
    if (activeThumb) {
      const containerWidth = container.clientWidth
      const thumbLeft = activeThumb.offsetLeft
      const thumbWidth = activeThumb.offsetWidth
      container.scrollTo({
        left: thumbLeft - containerWidth / 2 + thumbWidth / 2,
        behavior: 'smooth',
      })
    }
  }, [currentIndex])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow || 'unset'
    }
  }, [lightboxOpen])

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % total)
      if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + total) % total)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen, total])

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total)
  }

  // Touch swipe handling for main card
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX)
  }

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX - touchEndX
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext()
      else handlePrev()
    }
    setTouchStartX(null)
  }

  // Touch swipe handling for modal
  const handleModalTouchStart = (e) => {
    setModalTouchStartX(e.touches[0].clientX)
  }

  const handleModalTouchEnd = (e) => {
    if (modalTouchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = modalTouchStartX - touchEndX
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext()
      else handlePrev()
    }
    setModalTouchStartX(null)
  }

  return (
    <section
      id="on-location-production"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[400px] w-[400px] rounded-full bg-purple-900/[0.07] blur-[100px]" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-medium leading-[1.04] tracking-tight text-white">
              On-Location &amp; Event Production Archive.
            </h2>
            <p className="text-sm md:text-base font-normal leading-relaxed text-zinc-300">
              Multi-camera filming, soundstage lighting, and live audio capture delivered on location in Barishal Bakerganj.
            </p>
          </div>

          {/* Action & Nav Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Play/Pause Toggle */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause auto-play' : 'Start auto-play'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-zinc-300 transition-colors hover:border-purple-600/40 hover:bg-white/10 hover:text-white"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>

            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-zinc-300 transition-colors hover:border-purple-600/40 hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-zinc-300 transition-colors hover:border-purple-600/40 hover:bg-white/10 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Link to Projects Page */}
            <Link
              href="/projects#event-coverage"
              className="group inline-flex h-[52px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 font-mono text-xs uppercase tracking-wider text-white transition-colors duration-200 hover:border-purple-600/50 hover:bg-white/10 shrink-0"
            >
              <span>View in Projects</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Main Stage Card */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0F] shadow-[0_20px_50px_rgba(0,0,0,0.6)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
        >
          {/* Main Visual Display Bay with Ambient Blurred Photo Background */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#070709] group">
            {/* Ambient Blurred Image Backdrop */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
              <Image
                src={activeProject.src}
                alt=""
                aria-hidden="true"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1280px"
                className="object-cover blur-3xl opacity-30 scale-110"
              />
              <div className="absolute inset-0 bg-[#0D0D0F]/40" />
            </div>

            {/* Uncropped, 100% Clean Foreground Image */}
            <Image
              src={activeProject.src}
              alt={activeProject.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 95vw, 1280px"
              className="object-contain relative z-10 transition-transform duration-500 group-hover:scale-[1.01]"
            />

            {/* Subtle top shade for corner pill contrast */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/60 to-transparent z-15" />

            {/* Top-Left: Slide Index Counter Badge */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3 py-1 font-mono text-xs text-zinc-300">
              <span className="text-purple-400 font-bold">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-400">{String(total).padStart(2, '0')}</span>
            </div>

            {/* Top-Right: Minimal Fullscreen Icon Trigger */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Fullscreen"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-md text-white transition-colors duration-200 hover:bg-purple-600 hover:border-purple-500 active:scale-95"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          {/* Autoplay Progress Line */}
          <div className="h-1 w-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-violet-500 transition-colors duration-200"
              style={{
                width: `${((currentIndex + 1) / total) * 100}%`,
              }}
            />
          </div>

          {/* Clean Information Bay (Below Image) */}
          <div className="p-5 sm:p-7 md:p-8 border-b border-white/[0.08] bg-[#0D0D0F]">
            <p className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
              {activeProject.location}
            </p>

            <h3 className="mt-1 font-heading text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-white leading-tight">
              {activeProject.title}
            </h3>

            <p className="mt-2 text-sm sm:text-base font-normal leading-relaxed text-zinc-300 max-w-3xl">
              {activeProject.description}
            </p>
          </div>

          {/* Clean Thumbnail Strip (Directly displays photos without clutter headers) */}
          <div className="p-3 sm:p-4 md:p-5 bg-[#09090B]">
            <div
              ref={thumbnailScrollRef}
              className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-none snap-x"
            >
              {barishalEventProjects.map((item, idx) => {
                const isActive = idx === currentIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-thumb-index={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`group/thumb relative aspect-video h-16 sm:h-20 lg:h-24 flex-shrink-0 snap-start overflow-hidden rounded-lg border text-left transition-colors duration-200 focus:outline-none ${
                      isActive
                        ? 'border-purple-600 ring-2 ring-purple-600/50 shadow-[0_0_16px_rgba(147,51,234,0.35)] scale-[1.02]'
                        : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                    }`}
                    aria-label={`Slide ${idx + 1}: ${item.title}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-1 right-1.5">
                      <span className="font-mono text-[10px] font-bold text-white/80">
                        0{idx + 1}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Highly Optimized Fullscreen Lightbox Modal (Teleported to document.body to bypass all stacking contexts & Navbar) */}
      {lightboxOpen && mounted && createPortal(
        <div
          onTouchStart={handleModalTouchStart}
          onTouchEnd={handleModalTouchEnd}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[99999] flex flex-col justify-between bg-black/98 backdrop-blur-2xl overscroll-none select-none"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          {/* Prominent Fixed Close Button (High contrast, impossible to miss on mobile & desktop) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxOpen(false)
            }}
            aria-label="Close fullscreen modal"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[100000] inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 sm:px-5 sm:py-2.5 font-sans text-sm font-semibold text-zinc-950 shadow-[0_10px_35px_rgba(0,0,0,0.9)] transition-colors duration-200 hover:bg-zinc-200 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
          >
            <X className="h-5 w-5 stroke-[2.5]" />
            <span>Close</span>
          </button>

          {/* Top Floating Counter Pill */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed top-4 left-4 sm:top-6 sm:left-6 z-[100000] inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/80 backdrop-blur-md px-3.5 py-1.5 font-mono text-xs text-zinc-300 shadow-xl"
          >
            <span className="text-purple-400 font-bold">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">{String(total).padStart(2, '0')}</span>
            <span className="text-zinc-600">&bull;</span>
            <span className="text-zinc-300">{activeProject.location}</span>
          </div>

          {/* Spacer for Top Bar */}
          <div className="h-16 sm:h-20 shrink-0 pointer-events-none" />

          {/* Edge-to-Edge Visual Area */}
          <div
            className="relative flex-1 min-h-0 w-full flex items-center justify-center px-2 sm:px-6 md:px-10"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Ambient Blurred Background in Lightbox */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
              <Image
                src={activeProject.src}
                alt=""
                aria-hidden="true"
                fill
                priority
                sizes="100vw"
                className="object-cover blur-3xl opacity-20 scale-125"
              />
            </div>

            {/* Uncropped Photo */}
            <div
              className="relative h-full w-full max-w-6xl max-h-[80vh] flex items-center justify-center z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activeProject.src}
                alt={activeProject.title}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Floating Nav Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handlePrev()
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-md text-white hover:bg-purple-600 hover:border-purple-500 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-md text-white hover:bg-purple-600 hover:border-purple-500 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Floating Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-30 p-4 sm:p-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent"
          >
            <div className="mx-auto max-w-4xl text-center space-y-1">
              <h4 className="font-heading text-base sm:text-lg font-medium text-white">
                {activeProject.title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 sm:line-clamp-none">
                {activeProject.description}
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
