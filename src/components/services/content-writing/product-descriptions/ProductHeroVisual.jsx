'use client'

import React, { useState } from 'react'
import {
  Check,
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Lock,
} from 'lucide-react'

const PLATFORMS = [
  { id: 'shopify', label: 'Shopify Store', url: 'store.yourbrand.com/products/chrono-pro' },
  { id: 'amazon', label: 'Amazon Listing', url: 'amazon.com/dp/B0CHRONOPRO' },
  { id: 'daraz', label: 'Daraz Marketplace', url: 'daraz.com.bd/products/chrono-pro' },
]

export default function ProductHeroVisual() {
  const [platform, setPlatform] = useState(0)
  const [selectedColor, setSelectedColor] = useState('Obsidian Matte')

  const current = PLATFORMS[platform]

  return (
    <div className="relative w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0F0F13] shadow-2xl">
        {/* Browser Chrome + Platform Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#16161C] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
          </div>

          <div className="hidden sm:flex flex-1 max-w-[240px] items-center gap-1.5 rounded-md border border-white/[0.07] bg-[#0C0C10] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
            <Lock className="h-2.5 w-2.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="truncate">{current.url}</span>
          </div>

          <div className="flex items-center gap-1">
            {PLATFORMS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlatform(idx)}
                className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors duration-150 cursor-pointer ${
                  platform === idx
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200'
                }`}
              >
                {p.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Product Detail Page Body */}
        <div className="p-4 sm:p-5 grid gap-5 sm:grid-cols-12 items-start">
          {/* Left: Product Studio Visual + Swatches + Specs */}
          <div className="sm:col-span-5 space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#1B1B24] via-[#121218] to-[#0B0B0F] p-5 flex items-center justify-center aspect-square">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-purple-600/20 blur-2xl"
              />
              {/* Minimalist Luxury Product Illustration (Matte Watch) */}
              <svg viewBox="0 0 160 160" className="w-36 h-36 drop-shadow-2xl" role="img" aria-label="Chrono Pro Matte Watch product illustration">
                <rect x="60" y="6" width="40" height="36" rx="8" fill="#1F1F27" stroke="#3F3F46" strokeWidth="1.5" />
                <rect x="60" y="118" width="40" height="36" rx="8" fill="#1F1F27" stroke="#3F3F46" strokeWidth="1.5" />
                <circle cx="80" cy="80" r="46" fill="#14141A" stroke="#52525B" strokeWidth="2.5" />
                <circle cx="80" cy="80" r="39" fill="#09090D" stroke="#9333EA" strokeOpacity="0.45" strokeWidth="1.2" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="80"
                    y1="46"
                    x2="80"
                    y2={deg % 90 === 0 ? '52' : '49'}
                    stroke={deg % 90 === 0 ? '#E4E4E7' : '#52525B'}
                    strokeWidth={deg % 90 === 0 ? '2' : '1'}
                    transform={`rotate(${deg} 80 80)`}
                  />
                ))}
                <line x1="80" y1="80" x2="80" y2="56" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="80" y1="80" x2="100" y2="70" stroke="#A855F7" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="80" cy="80" r="3.2" fill="#A855F7" />
                <rect x="125" y="73" width="6" height="14" rx="2" fill="#3F3F46" />
              </svg>
            </div>

            {/* Variant Swatches */}
            <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#15151B] px-3 py-2">
              <span className="font-mono text-[10px] text-zinc-400 truncate">{selectedColor}</span>
              <div className="flex items-center gap-1.5">
                {[
                  { name: 'Obsidian Matte', cls: 'bg-zinc-900 border-white/40' },
                  { name: 'Slate Titanium', cls: 'bg-zinc-500 border-white/20' },
                  { name: 'Deep Violet', cls: 'bg-purple-700 border-purple-400/50' },
                ].map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`h-4 w-4 rounded-full border cursor-pointer ${c.cls} ${
                      selectedColor === c.name ? 'ring-2 ring-purple-500 ring-offset-1 ring-offset-[#15151B]' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Mini Specs Grid */}
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              {[
                { k: 'Case', v: '42mm Steel' },
                { k: 'Water', v: '5 ATM Rated' },
                { k: 'Glass', v: 'Sapphire' },
                { k: 'Warranty', v: '2 Years' },
              ].map((s) => (
                <div key={s.k} className="rounded-lg border border-white/[0.06] bg-[#15151B] px-2.5 py-1.5">
                  <span className="block font-mono text-[8.5px] text-zinc-500 uppercase">{s.k}</span>
                  <span className="font-medium text-zinc-200">{s.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Benefit-Led Product Copy + Bullets + CTA */}
          <div className="sm:col-span-7 space-y-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-purple-400 uppercase tracking-wider">
                  {current.label} Format
                </span>
                <span className="inline-flex items-center gap-1 text-[10.5px] text-amber-400 font-mono tabular-nums">
                  <Star className="h-3 w-3 fill-amber-400" aria-hidden="true" />
                  4.9 (186)
                </span>
              </div>

              <h3 className="font-heading text-lg sm:text-xl font-semibold text-white leading-tight">
                Chrono Pro Matte &mdash; Everyday Minimalist Watch
              </h3>

              <p className="font-heading text-base font-semibold text-white tabular-nums">
                ৳8,450 <span className="ml-1 font-mono text-[10px] font-normal text-emerald-400">In Stock</span>
              </p>
            </div>

            {/* Benefit-Led Description */}
            <p className="text-xs leading-relaxed text-zinc-300">
              Engineered for humid commutes and formal meetings alike. Scratch-resistant sapphire glass and a brushed 316L steel case keep its matte finish crisp through daily wear without heavy wrist fatigue.
            </p>

            {/* Scannable Benefit Bullets */}
            <ul className="space-y-1.5 border-t border-white/[0.07] pt-3">
              {[
                'Anti-reflective sapphire crystal stays legible in harsh sunlight',
                '5 ATM water resistance handles monsoon rain and daily splashes',
                'Quick-release fluoroelastomer strap swaps in 10 seconds',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2 text-[11px] text-zinc-200">
                  <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                  <span className="leading-snug">{b}</span>
                </li>
              ))}
            </ul>

            {/* Primary Add to Cart CTA */}
            <div className="pt-1 space-y-2">
              <div className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-5 py-2.5 text-xs font-medium text-white shadow-lg shadow-purple-600/20">
                <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart &mdash; {selectedColor}</span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <Truck className="h-3 w-3 text-purple-500" aria-hidden="true" />
                  24h Dhaka Delivery
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  Original Copy &middot; SEO Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
