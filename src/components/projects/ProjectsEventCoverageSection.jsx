'use client'

import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { SectionHeading } from '../GrowthPortfolioSection'
import {
  MapPin,
  Camera,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Radio,
  Layers,
} from 'lucide-react'

export default function ProjectsEventCoverageSection({
  projects = [],
  number = '07',
  onSelectPhoto = null,
}) {
  const [activePhoto, setActivePhoto] = useState(null)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [touchStartX, setTouchStartX] = useState(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleOpenPhoto = (project, index) => {
    if (onSelectPhoto) {
      onSelectPhoto(project)
    } else {
      setActivePhoto(project)
      setActivePhotoIndex(index)
      setModalOpen(true)
    }
  }

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!modalOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev || 'unset'
    }
  }, [modalOpen])

  // Keyboard navigation for modal
  useEffect(() => {
    if (!modalOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false)
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => {
          const nextIdx = (prev + 1) % projects.length
          setActivePhoto(projects[nextIdx])
          return nextIdx
        })
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => {
          const prevIdx = (prev - 1 + projects.length) % projects.length
          setActivePhoto(projects[prevIdx])
          return prevIdx
        })
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalOpen, projects])

  // Modal touch swipe
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX)
  }

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX - touchEndX
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActivePhotoIndex((prev) => {
          const nextIdx = (prev + 1) % projects.length
          setActivePhoto(projects[nextIdx])
          return nextIdx
        })
      } else {
        setActivePhotoIndex((prev) => {
          const prevIdx = (prev - 1 + projects.length) % projects.length
          setActivePhoto(projects[prevIdx])
          return prevIdx
        })
      }
    }
    setTouchStartX(null)
  }

  if (!projects || projects.length === 0) return null

  const currentModalPhoto = projects[activePhotoIndex] || projects[0]

  return (
    <section
      id="event-coverage"
      className="relative isolate scroll-mt-36 border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          number={number}
          title="On-Location event coverage"
          count={`${projects.length} verified showcases`}
        />

        {/* Overview Header Banner */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D0D0F] p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.3)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-purple-400 border border-purple-600/20 bg-purple-600/10 px-3 py-1 rounded-full">
                <Radio className="h-3 w-3 text-purple-400 animate-pulse" />
                <span>Field Production &bull; Barishal Bakerganj</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white leading-tight">
                Event Production Archive
              </h3>
              <p className="mt-3 text-sm md:text-base font-normal leading-relaxed text-zinc-300 max-w-2xl">
                High-resolution photographic documentation of our on-location event coverage in Bakerganj, Barishal. Capturing stage proceedings, guest addresses, and venue atmosphere.
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 lg:border-t-0 lg:border-l lg:border-white/[0.08] lg:pl-8 lg:pt-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-600/20 bg-purple-600/10 text-purple-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
                    Deployment Location
                  </p>
                  <p className="text-xs text-zinc-400">
                    Bakerganj, Barishal, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-600/20 bg-purple-600/10 text-purple-400">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
                    Production Format
                  </p>
                  <p className="text-xs text-zinc-400">
                    On-Location Multi-Camera Coverage &amp; Sound
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-600/20 bg-purple-600/10 text-purple-400">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-purple-400 font-semibold">
                    Master Archive
                  </p>
                  <p className="text-xs text-zinc-400">
                    {projects.length} High-Resolution Master Captures
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((item, idx) => {
            const isFeaturedFirst = idx === 0

            return (
              <article
                key={item.id || idx}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0F] shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-purple-600/40 hover:bg-[#121214] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isFeaturedFirst ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Photo Preview Container */}
                <button
                  type="button"
                  onClick={() => handleOpenPhoto(item, idx)}
                  className={`group/btn relative block w-full overflow-hidden bg-[#18181B] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                    isFeaturedFirst ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[16/10]'
                  }`}
                  aria-label={`View full preview: ${item.title}`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes={
                      isFeaturedFirst
                        ? '(max-width: 1024px) 100vw, 66vw'
                        : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                    }
                    className="object-cover transition-transform duration-500 group-hover/btn:scale-105"
                  />

                  {/* Corner Index */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-zinc-300 backdrop-blur-md">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Hover Inspection Prompt */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover/btn:opacity-100">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/80 backdrop-blur-md text-white shadow-xl">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Card Content Details */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-purple-400 font-semibold">
                    <MapPin className="h-3 w-3" />
                    <span>{item.location}</span>
                  </div>

                  <h4 className="mt-2 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-xs sm:text-sm font-normal leading-relaxed text-zinc-400 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => handleOpenPhoto(item, idx)}
                      className="font-mono text-[11px] uppercase tracking-wider text-purple-400 hover:text-purple-300 transition-colors inline-flex items-center gap-1"
                    >
                      <span>Full view</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Highly Optimized Lightbox Modal (Teleported to document.body) */}
      {modalOpen && mounted && createPortal(
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-[99999] flex flex-col justify-between bg-black/98 backdrop-blur-2xl overscroll-none select-none"
          role="dialog"
          aria-modal="true"
          aria-label={currentModalPhoto.title}
        >
          {/* Prominent Fixed Close Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setModalOpen(false)
            }}
            aria-label="Close fullscreen modal"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[100000] inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 sm:px-5 sm:py-2.5 font-sans text-sm font-semibold text-zinc-950 shadow-[0_10px_35px_rgba(0,0,0,0.9)] transition-all duration-200 hover:bg-zinc-200 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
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
              {String(activePhotoIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">{String(projects.length).padStart(2, '0')}</span>
            <span className="text-zinc-600">&bull;</span>
            <span className="text-zinc-300">{currentModalPhoto.location}</span>
          </div>

          {/* Spacer for Top Bar */}
          <div className="h-16 sm:h-20 shrink-0 pointer-events-none" />

          {/* Edge-to-Edge Visual Area */}
          <div
            className="relative flex-1 min-h-0 w-full flex items-center justify-center px-2 sm:px-6 md:px-10"
            onClick={() => setModalOpen(false)}
          >
            {/* Ambient Blurred Background in Lightbox */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
              <Image
                src={currentModalPhoto.src}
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
                src={currentModalPhoto.src}
                alt={currentModalPhoto.title}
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
                const prevIdx = (activePhotoIndex - 1 + projects.length) % projects.length
                setActivePhotoIndex(prevIdx)
                setActivePhoto(projects[prevIdx])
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
                const nextIdx = (activePhotoIndex + 1) % projects.length
                setActivePhotoIndex(nextIdx)
                setActivePhoto(projects[nextIdx])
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
                {currentModalPhoto.title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 sm:line-clamp-none">
                {currentModalPhoto.description}
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
