'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { SectionHeading } from '../GrowthPortfolioSection'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { DESIGN_CATEGORIES } from '../../data/designProjects'

const GRAPHICS_DRIVE_URL =
  'https://drive.google.com/drive/folders/1t3nT_Weno3iKG_EBwTD0ArETPmtolOzz?usp=sharing'

export default function ProjectsDesignSection({
  designWorks,
  imageSectionRef,
  onSelectWork,
  onOpenArchive,
}) {
  const [activeCategory, setActiveCategory] = useState('all')

  const categoryCounts = useMemo(() => {
    const counts = { all: designWorks.length }
    for (const item of designWorks) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [designWorks])

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'all') return designWorks
    return designWorks.filter((item) => item.category === activeCategory)
  }, [designWorks, activeCategory])

  const visibleWorks = filteredWorks.slice(0, 8)

  return (
    <section
      ref={imageSectionRef}
      id="branding-work"
      className="relative isolate scroll-mt-36 border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          number="06"
          title="Creative & Graphic Design Archive"
          count={`${designWorks.length} curated visuals`}
        />

        <div className="mt-8 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] shadow-[0_15px_40px_rgba(0,0,0,0.3)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
          {/* Header & Category Filter Bar */}
          <div className="border-b border-white/[0.08] p-6 md:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-tight tracking-tight text-white">
                  Logos, Packaging, Print &amp; Social Media Design
                </h3>
                <p className="mt-3 text-sm md:text-base font-normal leading-relaxed text-zinc-300">
                  Browse Frame Cipher&apos;s design portfolio by category — from brand logos and retail packaging dielines to brochures, YouTube thumbnails, and high-converting social creatives.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenArchive}
                className="group inline-flex min-h-[48px] h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:border-purple-600/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 shrink-0"
              >
                <span>View all {designWorks.length} designs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter design archive by category"
              className="mt-7 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none pb-1"
            >
              {DESIGN_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.id] || 0
                if (cat.id !== 'all' && count === 0) return null
                const isSelected = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-xs sm:text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                      isSelected
                        ? 'border-purple-600 bg-purple-600 text-white'
                        : 'border-white/[0.1] bg-[#18181B] text-zinc-300 hover:border-white/[0.2] hover:text-white'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-white/90' : 'text-zinc-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Categorized 4-Column Design Grid */}
          <div className="p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleWorks.map((work) => (
                <article
                  key={work.src}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B] transition-colors duration-200 hover:border-white/[0.2]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectWork(work)}
                    aria-label={`View full preview: ${work.title || `Design ${work.number}`}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#09090B] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                  >
                    <Image
                      src={work.src}
                      alt={work.alt || work.title || `Frame Cipher selected work ${work.number}`}
                      fill
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 24vw"
                      quality={82}
                      className="object-contain p-2.5 transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between border-t border-white/[0.06] p-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {work.label || 'Design Archive'}
                      </span>
                      <h4 className="mt-1 font-heading text-sm font-medium leading-snug text-white line-clamp-2">
                        {work.title || `Selected Visual ${work.number}`}
                      </h4>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredWorks.length > visibleWorks.length && (
              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
                <p className="font-mono text-xs tabular-nums text-zinc-400">
                  Showing {visibleWorks.length} of {filteredWorks.length} in{' '}
                  {DESIGN_CATEGORIES.find((c) => c.id === activeCategory)?.label || 'All Work'}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenArchive}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <span>Open full gallery ({filteredWorks.length})</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={GRAPHICS_DRIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-purple-600/50 bg-purple-600/10 px-5 text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <span>View more portfolio</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
