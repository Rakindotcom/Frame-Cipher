'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { BarChart3, Maximize2, X } from 'lucide-react'
import { PAID_ADS_PROOF_CATEGORIES, PAID_ADS_PROOFS } from '@/data/paidAdsProofs'

export default function PaidAdsProofGallery({ variant = 'section' }) {
  const [category, setCategory] = useState('all')
  const [active, setActive] = useState(null)

  const filtered =
    category === 'all'
      ? PAID_ADS_PROOFS
      : PAID_ADS_PROOFS.filter((item) => item.category === category)

  useEffect(() => {
    if (!active) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [active])

  const content = (
    <div className="min-w-0">
      <div className="flex min-w-0 flex-col gap-5 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-purple-600 tabular-nums">/07</span>
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
              Ads Manager Snapshots
            </h3>
          </div>
          <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
            Direct Meta Ads Manager performance screenshots from 2026 covering website-purchase
            scaling, A/B split tests, and Messenger campaigns.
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
                onClick={() => setCategory(tab.id)}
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

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors duration-200 hover:border-purple-600/40 hover:bg-[#151518] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent hover:before:via-purple-600/50 before:to-transparent"
          >
            <button
              type="button"
              onClick={() => setActive(item)}
              aria-label={`Inspect ${item.title}`}
              className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-zinc-950 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-600"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-purple-600 group-hover:bg-purple-600">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>

            <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
              <div className="flex min-w-0 items-center justify-between gap-2 font-sans text-xs text-zinc-400">
                <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-zinc-300">
                  <BarChart3 className="h-3.5 w-3.5 shrink-0 text-purple-600" />
                  {item.period}
                </span>
                <span className="truncate">{item.structure}</span>
              </div>
              <h4 className="mt-2 font-heading text-base font-medium leading-snug tracking-tight text-white">
                {item.title}
              </h4>
              <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-zinc-400">
                {item.caption}
              </p>

              {/* Metric tray matching GrowthPortfolioSection MetricPair */}
              <div className="mt-auto pt-5">
                <dl className="grid min-w-0 grid-cols-3 gap-2 rounded-xl border border-white/[0.08] bg-[#18181B] p-3">
                  <div className="min-w-0 border-l-2 border-purple-600 pl-2 py-0.5">
                    <dt className="font-sans text-[10px] text-zinc-400">Results</dt>
                    <dd className="mt-0.5 truncate font-heading text-xs font-semibold tabular-nums text-white">
                      {item.metric}
                    </dd>
                  </div>
                  <div className="min-w-0 border-l-2 border-purple-600/60 pl-2 py-0.5">
                    <dt className="font-sans text-[10px] text-zinc-400">Cost</dt>
                    <dd className="mt-0.5 truncate font-heading text-xs font-semibold tabular-nums text-white">
                      {item.cost}
                    </dd>
                  </div>
                  <div className="min-w-0 border-l-2 border-white/20 pl-2 py-0.5">
                    <dt className="font-sans text-[10px] text-zinc-400">Spend</dt>
                    <dd className="mt-0.5 truncate font-heading text-xs font-semibold tabular-nums text-zinc-200">
                      {item.spend}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="paid-ads-lightbox-title"
            onClick={() => setActive(null)}
          >
            <div
              className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0F0F12] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate font-sans text-xs text-zinc-400">
                    {active.period} &bull; {active.structure} &bull; Spend {active.spend}
                  </p>
                  <h4
                    id="paid-ads-lightbox-title"
                    className="truncate font-heading text-base font-medium text-white sm:text-lg"
                  >
                    {active.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close snapshot preview"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.05] text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-auto bg-black p-3 sm:p-5">
                <img
                  src={active.image}
                  alt={active.alt}
                  className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
                />
                <p className="mt-3 text-center font-sans text-xs text-zinc-400">
                  {active.caption} ({active.metric} &bull; {active.cost})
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
