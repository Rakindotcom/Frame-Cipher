'use client'

import React from 'react'
import { Check, Clock, Users } from 'lucide-react'
import PosterButton from '../home/PosterButton'

function normalizeParagraphs(value) {
  if (!value) return []
  if (Array.isArray(value)) return value.filter(Boolean)
  return [value]
}

export default function UnifiedPricingSection({
  id = 'pricing',
  title = 'Transparent Pricing.',
  description,
  packages = [],
  costRows = [],
  priceFactors = [],
  marketNote = '',
}) {
  const paragraphs = normalizeParagraphs(description)
  const count = packages.length

  const gridColsClass =
    count <= 1
      ? 'grid-cols-1 max-w-xl'
      : count === 2
        ? 'grid-cols-1 md:grid-cols-2 max-w-5xl'
        : count === 3
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'

  const priceSizeClass =
    count >= 4
      ? 'text-2xl sm:text-3xl'
      : 'text-3xl sm:text-4xl'

  return (
    <section
      id={id}
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Pure Solid-White H2 Header (Zero Kickers) */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            {title}
          </h2>
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'text-base sm:text-lg font-normal leading-relaxed text-zinc-300'
                  : 'text-sm sm:text-base font-normal leading-relaxed text-zinc-400'
              }
            >
              {para}
            </p>
          ))}
        </div>

        {/* Canonical Pricing Package Grid */}
        {count > 0 && (
          <div className={`mt-12 grid gap-6 ${gridColsClass}`}>
            {packages.map((pkg, idx) => {
              const name = pkg.name || pkg.title || pkg.tier || `Package ${idx + 1}`
              const price = pkg.price || pkg.investment || pkg.cost || ''
              const period = pkg.period || pkg.unit || pkg.priceNote || pkg.billing || pkg.cadence || ''
              const isHighlighted = Boolean(pkg.highlight || pkg.popular || pkg.featured || pkg.isPopular)
              const badge = pkg.badge || pkg.tag || pkg.recommendedLabel || (isHighlighted ? 'Most Popular' : '')
              const scope = pkg.scope || pkg.description || pkg.covered || pkg.summary || pkg.subtitle || ''
              const suitableFor = pkg.suitableFor || pkg.bestFor || pkg.for || pkg.idealFor || pkg.target || ''
              const delivery = pkg.delivery || pkg.timeline || pkg.turnaround || pkg.duration || ''
              const features = pkg.features || pkg.deliverables || pkg.items || pkg.includes || pkg.bullets || []
              const ctaText = pkg.cta || pkg.ctaText || pkg.buttonText || 'Get Started'
              const ctaHref = pkg.ctaHref || pkg.href || '/contact'
              const pkgIndex = String(idx + 1).padStart(2, '0')

              const priceStr = String(price || '')
              const dynamicPriceSize =
                priceStr.length > 16
                  ? 'text-xl sm:text-2xl'
                  : priceStr.length > 11 || count >= 4
                    ? 'text-2xl sm:text-3xl'
                    : priceSizeClass

              return (
                <article
                  key={`${name}-${idx}`}
                  className={`relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px ${
                    isHighlighted
                      ? 'border-purple-600 bg-[#121214] ring-1 ring-purple-600/30 hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent'
                      : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16] hover:bg-[#18181B] before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent'
                  }`}
                >
                  <div>
                    {/* Top Index + Optional Badge */}
                    <div className="flex items-center justify-between gap-2 min-h-[24px]">
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
                        Package {pkgIndex}
                      </span>
                      {badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                            isHighlighted
                              ? 'bg-purple-600 text-white'
                              : 'border border-white/[0.1] bg-white/[0.04] text-zinc-300'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </div>

                    {/* Plan Name (Solid White H3) */}
                    <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-white">
                      {name}
                    </h3>

                    {/* Price Row (Fits cleanly inside card without overflowing) */}
                    {price && (
                      <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 min-w-0">
                        <span
                          className={`font-heading ${dynamicPriceSize} font-bold leading-tight tracking-tight text-white tabular-nums break-words`}
                        >
                          {price}
                        </span>
                        {period && (
                          <span className="font-mono text-xs text-zinc-400">
                            {period}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Scope Description */}
                    {scope && (
                      <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                        {scope}
                      </p>
                    )}

                    {/* Delivery / Best-For Tray */}
                    {(delivery || suitableFor) && (
                      <div className="mt-4 space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5">
                        {delivery && (
                          <div className="flex items-start gap-2 font-mono text-xs text-zinc-300">
                            <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="leading-snug">{delivery}</span>
                          </div>
                        )}
                        {suitableFor && (
                          <div className="flex items-start gap-2 font-mono text-xs text-zinc-300">
                            <Users className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="leading-snug">{suitableFor}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Vertical Deliverables List with Emerald Checkmarks */}
                    {features.length > 0 && (
                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                        {features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5 text-sm font-normal text-zinc-200">
                            <Check
                              className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Full-Width CTA Button */}
                  <div className="mt-8 pt-2">
                    <PosterButton
                      href={ctaHref}
                      variant={isHighlighted ? 'primary' : 'outline'}
                      className="w-full justify-center whitespace-nowrap"
                    >
                      {ctaText}
                    </PosterButton>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Optional Cost Breakdown Ledger & Pricing Factors (used by Studio pages) */}
        {(costRows.length > 0 || priceFactors.length > 0) && (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {costRows.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
                <div className="border-b border-white/[0.08] bg-[#18181B]/60 px-6 py-4">
                  <h3 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                    Rate Breakdown
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-white/[0.06] text-sm">
                      {costRows.map((row, rIdx) => (
                        <tr key={rIdx} className="transition-colors hover:bg-white/[0.02]">
                          <td className="py-3.5 px-6 text-zinc-200">{row[0]}</td>
                          <td className="py-3.5 px-6 text-right font-mono text-xs sm:text-sm font-semibold text-white tabular-nums whitespace-nowrap">
                            {row[1]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {priceFactors.length > 0 && (
              <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7">
                <h3 className="font-heading text-base sm:text-lg font-medium tracking-tight text-white">
                  What Determines Final Scope
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {priceFactors.map((factor, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{factor}</span>
                    </li>
                  ))}
                </ul>
                {marketNote && (
                  <p className="mt-5 border-t border-white/[0.06] pt-4 text-xs sm:text-sm leading-relaxed text-zinc-400">
                    {marketNote}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
