'use client'

import React, { useState } from 'react'

export default function MetaHeroVisual() {
  const [focus, setFocus] = useState(null)

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none bg-transparent">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.18),rgba(24,119,242,0.12)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 540 380"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Meta Infinity Loop connecting Creative Video and Server-Side CAPI Scaling"
      >
        <defs>
          <linearGradient id="metaInf" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="metaGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="164" cy="190" r="96" stroke="rgba(56,189,248,0.14)" strokeDasharray="3 6" className="m-spin-l" />
        <circle cx="376" cy="190" r="96" stroke="rgba(52,211,153,0.14)" strokeDasharray="3 6" className="m-spin-r" />

        {/* Ghost Meta Infinity Track */}
        <path
          d="M 270 190 C 232 113, 128 105, 102 167 C 82 215, 124 277, 186 261 C 228 250, 252 217, 270 190 C 288 163, 312 130, 354 119 C 416 103, 458 165, 438 213 C 412 275, 308 267, 270 190 Z"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Luminous Twin Energy Pulses */}
        <path
          d="M 270 190 C 232 113, 128 105, 102 167 C 82 215, 124 277, 186 261 C 228 250, 252 217, 270 190 C 288 163, 312 130, 354 119 C 416 103, 458 165, 438 213 C 412 275, 308 267, 270 190 Z"
          stroke="url(#metaInf)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="190 620"
          filter="url(#metaGlow)"
          className="m-loop-run"
        />
        <path
          d="M 270 190 C 232 113, 128 105, 102 167 C 82 215, 124 277, 186 261 C 228 250, 252 217, 270 190 C 288 163, 312 130, 354 119 C 416 103, 458 165, 438 213 C 412 275, 308 267, 270 190 Z"
          stroke="#A855F7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="90 720"
          filter="url(#metaGlow)"
          className="m-loop-run-2"
        />

        {/* Left Loop Icon: Film / Reels Creative Icon */}
        <g
          onMouseEnter={() => setFocus('creative')}
          onMouseLeave={() => setFocus(null)}
          className="cursor-pointer"
        >
          <circle cx="164" cy="190" r="28" fill="rgba(9,9,11,0.55)" stroke={focus === 'creative' ? '#38BDF8' : 'rgba(56,189,248,0.4)'} strokeWidth="1.5" />
          <g transform="translate(152, 178)" stroke={focus === 'creative' ? '#FFFFFF' : '#38BDF8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="3" />
            <polygon points="10 8 16 12 10 16 10 8" fill={focus === 'creative' ? '#FFFFFF' : '#38BDF8'} stroke="none" />
          </g>
        </g>

        {/* Right Loop Icon: Server / CAPI + Growth Icon */}
        <g
          onMouseEnter={() => setFocus('capi')}
          onMouseLeave={() => setFocus(null)}
          className="cursor-pointer"
        >
          <circle cx="376" cy="190" r="28" fill="rgba(9,9,11,0.55)" stroke={focus === 'capi' ? '#34D399' : 'rgba(52,211,153,0.4)'} strokeWidth="1.5" />
          <g transform="translate(364, 178)" stroke={focus === 'capi' ? '#FFFFFF' : '#34D399'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 17L9 11L13 15L21 7" />
            <path d="M15 7H21V13" />
          </g>
        </g>

        {/* Center Intersection Zap Icon */}
        <circle cx="270" cy="190" r="20" fill="#09090B" stroke="#A855F7" strokeWidth="2" filter="url(#metaGlow)" />
        <polygon points="271 180 263 191 270 191 269 200 277 189 270 189 271 180" fill="#34D399" className="m-core" />
      </svg>

      <style jsx>{`
        .m-loop-run { animation: mRun 3.8s linear infinite; }
        .m-loop-run-2 { animation: mRun 3.8s linear infinite; animation-delay: -1.9s; }
        .m-spin-l { transform-origin: 164px 190px; animation: mSpin 26s linear infinite; }
        .m-spin-r { transform-origin: 376px 190px; animation: mSpin 26s linear infinite reverse; }
        .m-core { animation: mPulse 2.2s ease-in-out infinite; }
        @keyframes mRun { from { stroke-dashoffset: 810; } to { stroke-dashoffset: 0; } }
        @keyframes mSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes mPulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
      `}</style>
    </div>
  )
}
