'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { PAID_ADS_PROOF_CATEGORIES, PAID_ADS_PROOFS } from '@/data/paidAdsProofs'

const INITIAL_VISIBLE = 6

export default function PaidAdsProofGallery({ variant = 'section' }) {
  const [category, setCategory] = useState('all')
  const [showAll, setShowAll] = useState(false)
  const [activeIndex, setActiveIndex] = useState(null)

  const filtered =
    category === 'all'
      ? PAID_ADS_PROOFS
      : PAID_ADS_PROOFS.filter((item) => item.category === category)

  const visible =
    category === 'all' && !showAll ? filtered.slice(0, INITIAL_VISIBLE) : filtered

  const active = activeIndex !== null ? filtered[activeIndex] : null

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length))
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        )
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, filtered.length])

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory)
    setActiveIndex(null)
    if (nextCategory !== 'all') setShowAll(true)
  }

  const content = (
    <div className="min-w-0">
      <div className="flex min-w-0 flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-baseline gap-3">
            <span className="font-sans text-xs font-semibold text-purple-600 tabular-nums">/07</span>
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
              Ads Manager Snapshots
            </h3>
          </div>
          <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
            Direct Meta Ads Manager screenshots from 2026 campaigns. Select any snapshot to
            inspect full resolution with keyboard navigation.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter Ads Manager snapshots"
          className="flex min-w-0 flex-wrap gap-2"
        >
          {PAID_ADS_PROOF_CATEGORIES.map((tab) => {
            const selected = category === tab.id
            const count =
              tab.id === 'all'
                ? PAID_ADS_PROOFS.length
                : PAID_ADS_PROOFS.filter((i) => i.category === tab.id).length
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleCategoryChange(tab.id)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                  selected
                    ? 'border-purple-600 bg-purple-600 text-white'
                    : 'border-white/[0.12] bg-white/[0.03] text-zinc-300 hover:border-white/[0.25] hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`tabular-nums ${selected ? 'text-purple-100' : 'text-zinc-500'}`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, idx) => (
          <article
            key={item.id}
            className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors duration-200 hover:border-purple-600/45 hover:bg-[#151518]"
          >
            {/* Inset mounted frame so bright Meta screenshots look curated */}
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect ${item.title}`}
              className="relative block w-full bg-[#0C0C0E] p-2.5 pb-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-600"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-white">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-purple-600">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>

            <div className="flex min-w-0 flex-1 flex-col p-5 pt-4">
              {/* Primary headline metric + period */}
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-heading text-lg font-semibold tracking-tight text-white tabular-nums">
                  {item.metric}
                </p>
                <span className="shrink-0 font-sans text-[11px] font-medium text-zinc-500">
                  {item.period}
                </span>
              </div>

              {/* Clean inline secondary metrics */}
              <p className="mt-1 font-sans text-xs font-medium text-purple-600 tabular-nums">
                {item.cost} <span className="text-zinc-600">&middot;</span>{' '}
                <span className="text-zinc-400">Spend {item.spend}</span>
              </p>

              <h4 className="mt-3 font-heading text-[15px] font-medium leading-snug tracking-tight text-zinc-100">
                {item.title}
              </h4>

              <div className="mt-auto pt-4">
                <p className="border-t border-white/[0.06] pt-3 font-sans text-xs text-zinc-500">
                  {item.structure}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Show all / Collapse toggle */}
      {category === 'all' && filtered.length > INITIAL_VISIBLE && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-6 font-sans text-xs font-semibold text-white transition-colors duration-200 hover:border-purple-600/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
          >
            {showAll
              ? 'Show fewer snapshots'
              : `Show all ${filtered.length} snapshots`}
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox with Prev/Next Navigation */}
      {active &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="paid-ads-lightbox-title"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0F0F12] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate font-sans text-xs text-zinc-400">
                    {activeIndex + 1} / {filtered.length} &middot; {active.period} &middot;{' '}
                    {active.structure} &middot; Spend {active.spend}
                  </p>
                  <h4
                    id="paid-ads-lightbox-title"
                    className="truncate font-heading text-base font-medium text-white sm:text-lg"
                  >
                    {active.title}
                  </h4>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    aria-label="Previous snapshot"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.05] text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    aria-label="Next snapshot"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.05] text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close snapshot preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.05] text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="overflow-auto bg-black p-3 sm:p-5">
                <img
                  src={active.image}
                  alt={active.alt}
                  className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
                />
                <p className="mt-3 text-center font-sans text-xs text-zinc-400">
                  {active.caption} ({active.metric} &middot; {active.cost})
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )

  if (variant === 'embedded') {
    return <div className="mt-16 min-w-0 border-t border-white/[0.08] pt-14">{content}</div>
  }

  return (
    <section
      id="ads-manager-proofs"
      className="relative isolate scroll-mt-28 overflow-x-hidden border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24"
    >
      <div className="mx-auto min-w-0 max-w-7xl">{content}</div>
    </section>
  )
}
