'use client'

import React from 'react'

export default function LandingPageHeroVisual() {
  return (
    <div className="relative w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#09090B] shadow-2xl before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/60 before:to-transparent">
        <img
          src="/images/services/landing-page-copy-hero.webp"
          alt="Conversion-focused dark-mode ecommerce product landing page copywriting showcase"
          width={1344}
          height={756}
          className="block w-full h-auto object-cover aspect-[16/10]"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  )
}
