'use client'

import React, { useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const proofMetrics = [
  { value: '7.2M+', label: 'Organic Facebook Views' },
  { value: '1M+', label: 'Top Breakout Reel' },
  { value: '447K+', label: 'Compound Peak' },
  { value: '390K+', label: 'Sustained Retention Peak' },
]

const proofCards = [
  {
    index: '01',
    src: '/images/case-studies/ferdoush-saleheen/proof-1m-views.webp',
    alt: 'Dr. Ferdoush Saleheen Facebook Reels crossing 1M views',
    title: 'Breakout video crossing 1M views',
    subtitle: '1M, 128K, 100K, 81K view counts on verified Facebook Reels feed.',
  },
  {
    index: '02',
    src: '/images/case-studies/ferdoush-saleheen/proof-447k-views.webp',
    alt: 'Dr. Ferdoush Saleheen compound Facebook distribution reaching 447K views',
    title: 'Compound Facebook distribution',
    subtitle: '447K, 378K, 287K, 267K, 151K, 109K views across diverse leadership topics.',
  },
  {
    index: '03',
    src: '/images/case-studies/ferdoush-saleheen/proof-390k-views.webp',
    alt: 'Dr. Ferdoush Saleheen sustained Facebook Reels authority reaching 390K views',
    title: 'Sustained algorithm authority',
    subtitle: '390K, 333K, 209K, 187K, 119K views proving repeatable retention.',
  },
]

export default function FacebookPortfolioProof() {
  const [lightboxImage, setLightboxImage] = useState(null)

  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header (100% Solid White H2, Zero Kickers) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Facebook Growth Proof: Dr. Ferdoush Saleheen
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
              Through structured content strategy, studio production, and short-form Facebook Reels distribution, Dr. Ferdoush Saleheen&apos;s personal brand generated over 7.2 million organic views on Facebook with breakout videos crossing 1M, 447K, and 390K views.
            </p>
          </div>
          <div className="shrink-0">
            <PosterButton href="/case-studies/dr-ferdoush-saleheen" variant="primary">
              Read Full Case Study
            </PosterButton>
          </div>
        </div>

        {/* Client Identity & Verified Metrics Summary Card */}
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <img
                src="/images/testimonials/ferdoush-saleheen.webp"
                alt="Dr. Ferdoush Saleheen"
                loading="lazy"
                decoding="async"
                className="h-14 w-14 shrink-0 rounded-full border border-white/[0.12] object-cover"
              />
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  Dr. Ferdoush Saleheen
                </h3>
                <p className="text-sm font-normal text-zinc-300">
                  Head of Supply Chain Department, Sharjah Maritime University · Personal Brand &amp; Facebook Reels Growth
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
              {proofMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.06] bg-[#18181B] px-4 py-3"
                >
                  <div className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-zinc-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Column Verified Facebook Screenshots Grid (Pure Editorial Media) */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {proofCards.map((card) => (
            <article
              key={card.index}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
            >
              {/* Unobstructed Screenshot Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#09090B]">
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  onClick={() => setLightboxImage(card)}
                  className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  onClick={() => setLightboxImage(card)}
                  aria-label={`View ${card.title} fullscreen`}
                  className="absolute right-3 bottom-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#09090B]/80 text-white backdrop-blur-sm transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Clean Caption Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {card.index}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-medium tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-zinc-300">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Fullscreen Proof Inspection */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121214]"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close fullscreen preview"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#09090B]/85 text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[82vh] w-full object-contain bg-[#09090B]"
            />
            <div className="border-t border-white/[0.08] px-6 py-4">
              <h4 className="font-heading text-base font-medium text-white">
                {lightboxImage.title}
              </h4>
              <p className="mt-1 text-sm text-zinc-300">{lightboxImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
