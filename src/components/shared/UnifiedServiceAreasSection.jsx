'use client'

import React from 'react'
import { MapPin, Globe, Check } from 'lucide-react'

function normalizeParagraphs(value) {
  if (!value) return []
  if (Array.isArray(value)) return value.filter(Boolean)
  return [value]
}

export default function UnifiedServiceAreasSection({
  id,
  title = 'Service Areas & Global Coverage.',
  description,
  areas = [],
}) {
  const introParagraphs = normalizeParagraphs(description)
  const gridColsClass =
    areas.length === 1
      ? 'grid-cols-1 max-w-3xl'
      : areas.length === 3
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2'

  return (
    <section
      id={id}
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Pure Solid-White H2 Header (Zero Kickers) */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            {title}
          </h2>
          {introParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Regional Cards Grid (Zero Box-in-Box Pills, Bare Deep Purple Icons) */}
        <div className={`grid gap-6 lg:gap-8 ${gridColsClass}`}>
          {areas.map((area, idx) => {
            const isGlobal =
              area.icon === 'global' ||
              /international|global|worldwide|remote|overseas|export|us,|uk,/i.test(area.title || '')
            const Icon =
              typeof area.icon === 'function'
                ? area.icon
                : isGlobal
                  ? Globe
                  : MapPin
            const tag = area.tag || area.label || area.badge || (isGlobal ? 'Global Delivery' : 'Domestic Market')
            const bodyParagraphs = normalizeParagraphs(area.paragraphs || area.body || area.description)
            const points = area.points || area.highlights || area.items || area.locations || []

            return (
              <article
                key={`${area.title}-${idx}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent"
              >
                <div className="space-y-4">
                  {/* Top Row: Bare Deep Purple Icon + Region Tag */}
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 whitespace-nowrap shrink-0">
                      {tag}
                    </span>
                  </div>

                  {/* Solid White H3 (Zero Purple Hover) */}
                  <h3 className="pt-1 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {area.title}
                  </h3>

                  {/* Clean Editorial Prose */}
                  {bodyParagraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={
                        pIdx === 0
                          ? 'text-sm sm:text-base font-normal leading-relaxed text-zinc-300'
                          : 'text-sm font-normal leading-relaxed text-zinc-400'
                      }
                    >
                      {para}
                    </p>
                  ))}

                  {/* Vertical Checklist with Emerald Checkmarks (Zero Pill Chips) */}
                  {points.length > 0 && (
                    <ul className="space-y-2.5 border-t border-white/[0.06] pt-4 text-sm text-zinc-200">
                      {points.map((pt, ptIdx) => (
                        <li key={ptIdx} className="flex items-start gap-2.5">
                          <Check
                            className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {area.coverage && (
                  <div className="mt-6 border-t border-white/[0.06] pt-4 flex items-center justify-between gap-4 font-mono text-xs text-zinc-400">
                    <span className="whitespace-nowrap shrink-0 text-zinc-500">Coverage:</span>
                    <span className="text-right text-zinc-300">{area.coverage}</span>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
