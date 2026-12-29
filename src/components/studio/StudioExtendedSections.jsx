'use client'

import Link from 'next/link'
import { BadgeCheck, MapPin, ArrowRight, Compass, Layers, ShieldCheck, Clock, Sliders, Sparkles } from 'lucide-react'

const guideIcons = [Compass, Layers, ShieldCheck, Clock, Sliders, Sparkles]

/**
 * StudioExtendedSections: long-form SEO content rendered from studioExtended data.
 * Styled to match DESIGN-SYSTEM.md v3.0.0 across all 25 Studio sub-pages.
 */
export default function StudioExtendedSections({ data }) {
  if (!data) return null
  const { marketNote, sections = [], costRows = [], extraFaqs = [], related = [] } = data
  if (!sections.length && !marketNote) return null

  return (
    <>
      {/* MARKET PRICING CONTEXT + COST TABLE */}
      {(marketNote || costRows.length > 0) && (
        <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
                What this costs in Dhaka: honestly priced
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              {marketNote && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 flex flex-col justify-between">
                  <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-200">{marketNote}</p>
                  <p className="mt-6 border-t border-white/[0.06] pt-4 flex items-start gap-2.5 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                    <MapPin className="h-4 w-4 shrink-0 text-purple-600 mt-0.5" aria-hidden="true" />
                    <span>
                      All sessions run from our physical stage: 6th Floor, Eurasia Building, Matikata ECB Chattar,
                      Dhaka 1206, with generator + IPS backup and fibre internet on every booking.
                    </span>
                  </p>
                </div>
              )}
              {costRows.length > 0 && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#121214] overflow-hidden">
                  <div className="border-b border-white/[0.08] bg-[#18181B] px-6 py-4">
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-white">
                      Indicative Cost Breakdown
                    </h3>
                  </div>
                  <dl className="divide-y divide-white/[0.06]">
                    {costRows.map(([item, range], i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-4 px-6 py-4"
                      >
                        <dt className="text-sm font-normal leading-relaxed text-zinc-300">{item}</dt>
                        <dd className="shrink-0 font-mono text-sm font-semibold text-white text-right tabular-nums">{range}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* LONG-FORM DEEP DIVE SECTIONS */}
      {sections.length > 0 && (
        <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
                Planning guide: quality, budget &amp; delivery
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {sections.map((s, i) => {
                const Icon = guideIcons[i % guideIcons.length]
                return (
                  <article
                    key={i}
                    className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-7 md:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <Icon
                        className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-white leading-snug">
                      {s.h}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">{s.p1}</p>
                    {s.p2 && (
                      <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">{s.p2}</p>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* EXTENDED FAQS + RELATED SERVICES */}
      {(extraFaqs.length > 0 || related.length > 0) && (
        <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {extraFaqs.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.08] tracking-tight text-white mb-8">
                  Pricing &amp; planning questions
                </h2>
                <div className="space-y-4">
                  {extraFaqs.map((f, i) => (
                    <details
                      key={i}
                      className="group rounded-2xl border border-white/[0.08] bg-[#121214] p-5 md:p-6 transition-colors duration-200 hover:border-white/[0.16]"
                    >
                      <summary className="cursor-pointer font-heading text-base md:text-lg font-semibold tracking-tight text-white list-none flex items-start gap-3">
                        <span className="font-mono text-xs text-purple-400 mt-1 tabular-nums">0{i + 1}</span>
                        <span>{f.q}</span>
                      </summary>
                      <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-zinc-300">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
            {related.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.08] tracking-tight text-white mb-8">
                  Related studio services
                </h2>
                <div className="space-y-3">
                  {related.map((r, i) => (
                    <Link
                      key={i}
                      href={r.href}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121214] p-5 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
                    >
                      <span className="flex items-center gap-3 text-sm sm:text-base font-medium tracking-tight text-white group-hover:text-purple-400 transition-colors duration-150">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-purple-600" aria-hidden="true" />
                        {r.label}
                      </span>
                      <ArrowRight className="h-4 w-4 text-purple-600 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
