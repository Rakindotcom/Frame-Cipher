'use client'

import React, { useState } from 'react'

export default function SocialMediaHeroVisual() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setTilt({
      rx: -(y / rect.height) * 16,
      ry: (x / rect.width) * 16,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[560px] aspect-square sm:aspect-[16/13] items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* 1. Ambient Radial Atmospheric Glow (Zero Box Container, Canvas Merged) */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-purple-600/[0.14] blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-blue-600/[0.08] blur-[150px]"
        aria-hidden="true"
      />

      {/* 2. Interactive 3D Stage (Zero Background Box, Completely Transparent) */}
      <div
        className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* CSS Keyframes for High-Performance 60fps Hardware-Accelerated Kinetic Orbits */}
        <style jsx>{`
          @keyframes outerOrbit {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes outerCounter {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
          @keyframes innerOrbit {
            from { transform: rotate(360deg); }
            to { transform: rotate(0deg); }
          }
          @keyframes innerCounter {
            from { transform: rotate(-360deg); }
            to { transform: rotate(0deg); }
          }
          @keyframes radarSweep {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes pulseCore {
            0%, 100% { transform: scale(1); opacity: 0.92; }
            50% { transform: scale(1.08); opacity: 1; }
          }
          @keyframes floatIcon {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          .animate-outer-orbit {
            animation: outerOrbit 42s linear infinite;
          }
          .animate-outer-counter {
            animation: outerCounter 42s linear infinite;
          }
          .animate-inner-orbit {
            animation: innerOrbit 30s linear infinite;
          }
          .animate-inner-counter {
            animation: innerCounter 30s linear infinite;
          }
          .animate-radar {
            animation: radarSweep 9s linear infinite;
          }
          .animate-pulse-core {
            animation: pulseCore 3.2s ease-in-out infinite;
          }
          .animate-float-icon {
            animation: floatIcon 4s ease-in-out infinite;
          }
        `}</style>

        {/* Radar Beam Sweep Across Multi-Channel Signals */}
        <div className="pointer-events-none absolute h-72 w-72 sm:h-80 sm:w-80 rounded-full overflow-hidden opacity-30">
          <div
            className="h-full w-full animate-radar"
            style={{
              background: 'conic-gradient(from 0deg at 50% 50%, rgba(168, 85, 247, 0.45) 0deg, transparent 65deg, transparent 360deg)',
            }}
          />
        </div>

        {/* SVG Orbital Track Geometry (Dashed Concentric Rings & Crosshairs) */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Inner Track (radius: 120) */}
          <circle
            cx="250"
            cy="250"
            r="120"
            stroke="rgba(168, 85, 247, 0.28)"
            strokeWidth="1.4"
            strokeDasharray="4 6"
          />
          {/* Outer Track (radius: 190) */}
          <circle
            cx="250"
            cy="250"
            r="190"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.4"
            strokeDasharray="6 8"
          />
          {/* Subtle Outer Boundary Ring */}
          <circle
            cx="250"
            cy="250"
            r="230"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeWidth="1"
          />
        </svg>

        {/* 3. Central Kinetic Core Node */}
        <div
          className="relative z-20 flex items-center justify-center"
          style={{ transform: 'translateZ(40px)' }}
        >
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-purple-500/50 bg-gradient-to-br from-[#1c1228] via-[#121214] to-[#09090B] shadow-[0_0_55px_rgba(168,85,247,0.45)] animate-pulse-core">
            <div className="absolute inset-1 rounded-full border border-purple-400/25" />
            <div className="absolute inset-2.5 rounded-full border border-dashed border-purple-500/40" />

            {/* Core Icon: Multi-Channel Network Node (Zero Text) */}
            <svg
              className="h-9 w-9 sm:h-10 sm:w-10 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
              <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
            </svg>
          </div>
        </div>

        {/* 4. OUTER ORBIT (Radius 190px, 3 Satellite Icons, Zero Text) */}
        <div
          className="absolute h-[380px] w-[380px] animate-outer-orbit pointer-events-none"
          style={{ transform: 'translateZ(30px)' }}
        >
          {/* Node 1: Instagram (Top at 0deg) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-outer-counter">
              <div className="group/node flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-pink-500/40 bg-gradient-to-br from-[#1f1118] via-[#121214] to-[#2c0e1e] p-3 shadow-[0_0_30px_rgba(236,72,153,0.35)] transition-all duration-300 hover:scale-115 hover:border-pink-400 hover:shadow-[0_0_45px_rgba(236,72,153,0.6)]">
                <svg
                  className="h-7 w-7 sm:h-8 sm:w-8 text-pink-400 drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Node 2: TikTok (Bottom-Right at 120deg) */}
          <div className="absolute top-[75%] left-[86%] -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-outer-counter">
              <div className="group/node flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-cyan-500/40 bg-gradient-to-br from-[#0e1c20] via-[#121214] to-[#072428] p-3 shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-all duration-300 hover:scale-115 hover:border-cyan-400 hover:shadow-[0_0_45px_rgba(6,182,212,0.6)]">
                <svg
                  className="h-7 w-7 sm:h-8 sm:w-8 text-cyan-400 drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Node 3: YouTube (Bottom-Left at 240deg) */}
          <div className="absolute top-[75%] left-[14%] -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-outer-counter">
              <div className="group/node flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-red-500/40 bg-gradient-to-br from-[#241012] via-[#121214] to-[#2c0c10] p-3 shadow-[0_0_30px_rgba(239,68,68,0.35)] transition-all duration-300 hover:scale-115 hover:border-red-400 hover:shadow-[0_0_45px_rgba(239,68,68,0.6)]">
                <svg
                  className="h-7 w-7 sm:h-8 sm:w-8 text-red-400 drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 5. INNER ORBIT (Radius 120px, 3 Satellite Icons, Reverse Spin, Zero Text) */}
        <div
          className="absolute h-[240px] w-[240px] animate-inner-orbit pointer-events-none"
          style={{ transform: 'translateZ(20px)' }}
        >
          {/* Node 4: Facebook (Top-Right at 60deg) */}
          <div className="absolute top-[18%] left-[82%] -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-inner-counter">
              <div className="group/node flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-blue-500/40 bg-gradient-to-br from-[#101b2a] via-[#121214] to-[#0d1828] p-2.5 shadow-[0_0_22px_rgba(59,130,246,0.3)] transition-all duration-300 hover:scale-115 hover:border-blue-400 hover:shadow-[0_0_35px_rgba(59,130,246,0.55)]">
                <svg
                  className="h-6 w-6 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Node 5: LinkedIn (Bottom at 180deg) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 pointer-events-auto">
            <div className="animate-inner-counter">
              <div className="group/node flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-sky-500/40 bg-gradient-to-br from-[#0c1a2c] via-[#121214] to-[#0a1828] p-2.5 shadow-[0_0_22px_rgba(14,165,233,0.3)] transition-all duration-300 hover:scale-115 hover:border-sky-400 hover:shadow-[0_0_35px_rgba(14,165,233,0.55)]">
                <svg
                  className="h-6 w-6 text-sky-400 drop-shadow-[0_0_10px_rgba(14,165,233,0.8)]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.01-3.28 1.64 1.64 0 0 0 .01 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Node 6: Threads / Community (Top-Left at 300deg) */}
          <div className="absolute top-[18%] left-[18%] -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-inner-counter">
              <div className="group/node flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-purple-500/40 bg-gradient-to-br from-[#1c1228] via-[#121214] to-[#160c22] p-2.5 shadow-[0_0_22px_rgba(168,85,247,0.3)] transition-all duration-300 hover:scale-115 hover:border-purple-400 hover:shadow-[0_0_35px_rgba(168,85,247,0.55)]">
                <svg
                  className="h-6 w-6 text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
