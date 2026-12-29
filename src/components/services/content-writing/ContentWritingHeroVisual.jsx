'use client'

import React from 'react'

export default function ContentWritingHeroVisual() {
  return (
    <div className="relative w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-2xl before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/60 before:to-transparent">
        <img
          src="/images/services/content-writing-hero.webp"
          alt="Framecipher content strategist writing and researching at a dark studio desk"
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
