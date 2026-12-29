'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import StudioServiceHeroVisual from './StudioServiceHeroVisual'

function splitHeadline(title) {
  if (typeof title !== 'string') return { main: title, accent: null }
  const match = title.match(/^(.*?)(\s+(?:in\s+Dhaka|in\s+Bangladesh|for\s+Brands\s+in\s+Dhaka|for\s+Businesses\s+in\s+Dhaka))$/i)
  if (match) {
    return { main: match[1].trim(), accent: match[2].trim() }
  }
  const words = title.trim().split(/\s+/)
  if (words.length >= 4) {
    return {
      main: words.slice(0, -2).join(' '),
      accent: words.slice(-2).join(' '),
    }
  }
  return { main: title, accent: null }
}

export default function StudioSubPageHero({
  breadcrumbLabel,
  title,
  subtitle,
  actions = null,
  visualVariant = 'default',
}) {
  const { main, accent } = splitHeadline(title)

  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8 md:pt-36 md:pb-24 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Navigation Header Row (Matches StudioHero) */}
        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-6">
          <nav
            aria-label="Breadcrumb navigation"
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400 flex-wrap"
          >
            <Link href="/" className="hover:text-white transition-colors duration-150">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" aria-hidden="true" />
            <Link href="/studio" className="hover:text-white transition-colors duration-150">
              Studio
            </Link>
            {breadcrumbLabel && (
              <>
                <ChevronRight className="h-3 w-3 text-zinc-600" aria-hidden="true" />
                <span className="text-purple-400">{breadcrumbLabel}</span>
              </>
            )}
          </nav>
        </div>

        {/* Symmetrical Two-Column Hero Grid (Matches StudioHero) */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.03] tracking-tight text-white [text-wrap:balance]">
              {main}
              {accent && <span className="block text-purple-600">{accent}</span>}
            </h1>

            {subtitle && (
              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200 max-w-2xl">
                {subtitle}
              </p>
            )}

            {actions && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                {actions}
              </div>
            )}

            <p className="text-sm text-zinc-400">Itemised quote in 48 hours.</p>
          </div>

          <div className="relative flex items-center justify-center">
            <StudioServiceHeroVisual variant={visualVariant} />
          </div>
        </div>
      </div>
    </section>
  )
}
