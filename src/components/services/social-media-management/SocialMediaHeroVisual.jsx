'use client'

import React, { useState, useEffect } from 'react'

const PLATFORMS = [
  {
    id: 'instagram',
    angle: -60,
    radius: 178,
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.55)',
    border: 'rgba(236,72,153,0.55)',
    bg: 'radial-gradient(circle at 30% 30%, rgba(236,72,153,0.28), rgba(18,18,20,0.92))',
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    angle: 0,
    radius: 192,
    color: '#22D3EE',
    glow: 'rgba(34,211,238,0.55)',
    border: 'rgba(34,211,238,0.55)',
    bg: 'radial-gradient(circle at 30% 30%, rgba(34,211,238,0.26), rgba(18,18,20,0.92))',
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    angle: 60,
    radius: 178,
    color: '#F43F5E',
    glow: 'rgba(244,63,94,0.55)',
    border: 'rgba(244,63,94,0.55)',
    bg: 'radial-gradient(circle at 30% 30%, rgba(244,63,94,0.28), rgba(18,18,20,0.92))',
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    angle: 120,
    radius: 178,
    color: '#3B82F6',
    glow: 'rgba(59,130,246,0.55)',
    border: 'rgba(59,130,246,0.55)',
    bg: 'radial-gradient(circle at 30% 30%, rgba(59,130,246,0.28), rgba(18,18,20,0.92))',
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    angle: 180,
    radius: 192,
    color: '#38BDF8',
    glow: 'rgba(56,189,248,0.55)',
    border: 'rgba(56,189,248,0.55)',
    bg: 'radial-gradient(circle at 30% 30%, rgba(56,189,248,0.28), rgba(18,18,20,0.92))',
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.01-3.28 1.64 1.64 0 0 0 .01 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
      </svg>
    ),
  },
  {
    id: 'community',
    angle: -120,
    radius: 178,
    color: '#A855F7',
    glow: 'rgba(168,85,247,0.6)',
    border: 'rgba(168,85,247,0.6)',
    bg: 'radial-gradient(circle at 30% 30%, rgba(168,85,247,0.3), rgba(18,18,20,0.92))',
    icon: (
      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
]

const CX = 270
const CY = 240

function polarToXY(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: CX + Math.cos(rad) * radius,
    y: CY + Math.sin(rad) * radius * 0.82,
  }
}

export default function SocialMediaHeroVisual() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHoveringNode, setIsHoveringNode] = useState(false)

  useEffect(() => {
    if (isHoveringNode) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PLATFORMS.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [isHoveringNode])

  const activePlatform = PLATFORMS[activeIndex]

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setTilt({
      rx: -(y / rect.height) * 14,
      ry: (x / rect.width) * 14,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[540px] aspect-[10/9] items-center justify-center select-none bg-transparent"
      style={{ perspective: '1200px' }}
      role="img"
      aria-label="Interactive Multi-Channel Social Media Content and Engagement Constellation"
    >
      {/* Dynamic Ambient Aura Shifting With Active Platform */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full blur-[110px] transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${activePlatform.glow}, rgba(147,51,234,0.14) 48%, transparent 72%)`,
        }}
        aria-hidden="true"
      />

      {/* Interactive 3D Parallax Stage */}
      <div
        className="relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* SVG Layer: Orbital Ellipses, Energy Beams, Signal Pulses & Rising Reactions */}
        <svg
          viewBox="0 0 540 480"
          className="h-full w-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="smRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#EC4899" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="smBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor={activePlatform.color} />
            </linearGradient>
            <filter id="smGlow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Tilted Orbital Rings */}
          <ellipse
            cx={CX}
            cy={CY}
            rx="212"
            ry="172"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx="186"
            ry="152"
            stroke="url(#smRingGrad)"
            strokeWidth="1.4"
            strokeDasharray="6 8"
            className="sm-orbit-slow"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx="126"
            ry="102"
            stroke="rgba(168,85,247,0.28)"
            strokeWidth="1.2"
            strokeDasharray="3 7"
            className="sm-orbit-rev"
          />

          {/* Connecting Signal Beams from Central Studio Core to Every Platform */}
          {PLATFORMS.map((platform, idx) => {
            const pos = polarToXY(platform.angle, platform.radius)
            const isActive = idx === activeIndex
            const midX = (CX + pos.x) / 2
            const midY = (CY + pos.y) / 2 - (idx % 2 === 0 ? 18 : -18)
            const pathD = `M ${CX} ${CY} Q ${midX} ${midY} ${pos.x} ${pos.y}`

            return (
              <g key={`beam-${platform.id}`}>
                <path
                  d={pathD}
                  stroke={isActive ? platform.color : 'rgba(255,255,255,0.12)'}
                  strokeWidth={isActive ? '2.2' : '1.1'}
                  strokeDasharray={isActive ? '6 5' : '3 6'}
                  filter={isActive ? 'url(#smGlow)' : undefined}
                  className={isActive ? 'sm-beam-active' : 'sm-beam-idle'}
                />
                {/* Traveling Light Packet Along Active Beam */}
                {isActive && (
                  <circle r="4.5" fill={platform.color} filter="url(#smGlow)">
                    <animateMotion dur="1.35s" repeatCount="indefinite" path={pathD} />
                  </circle>
                )}
              </g>
            )
          })}

          {/* Expanding Radar Pulse Wave from Core */}
          <circle cx={CX} cy={CY} r="58" stroke={activePlatform.color} strokeWidth="1.5" className="sm-sonar" />
          <circle cx={CX} cy={CY} r="58" stroke="#A855F7" strokeWidth="1.2" className="sm-sonar sm-sonar-delay" />

          {/* Floating Engagement Reaction Glyphs (Heart, Play, Sparkle, Bookmark) */}
          <g className="sm-float-1" opacity="0.9">
            <path
              d="M172 130c-2.2-4-7.8-4-10 0-2.2-4-7.8-4-10 0-2.5 4.4 1.6 9.8 10 15.2 8.4-5.4 12.5-10.8 10-15.2z"
              fill="#EC4899"
              filter="url(#smGlow)"
            />
          </g>
          <g className="sm-float-2" opacity="0.9">
            <polygon points="376,120 390,128 376,136" fill="#22D3EE" filter="url(#smGlow)" />
          </g>
          <g className="sm-float-3" opacity="0.85">
            <path
              d="M388 336l2.8 7.2 7.2 2.8-7.2 2.8-2.8 7.2-2.8-7.2-7.2-2.8 7.2-2.8z"
              fill="#A855F7"
              filter="url(#smGlow)"
            />
          </g>
          <g className="sm-float-4" opacity="0.85">
            <path
              d="M148 336h12v16l-6-4-6 4v-16z"
              stroke="#34D399"
              strokeWidth="2"
              strokeLinejoin="round"
              fill="rgba(52,211,153,0.22)"
            />
          </g>
        </svg>

        {/* Central 3D Holographic Reel / Content Studio Core */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ transform: 'translate(-50%, -50%) translateZ(48px)' }}
        >
          <div
            className="relative flex h-36 w-24 sm:h-40 sm:w-28 flex-col justify-between overflow-hidden rounded-[22px] border p-3 backdrop-blur-md transition-all duration-500"
            style={{
              borderColor: activePlatform.border,
              background: 'linear-gradient(155deg, rgba(28,18,44,0.92), rgba(12,12,15,0.96))',
              boxShadow: `0 0 55px ${activePlatform.glow}, inset 0 1px 0 rgba(255,255,255,0.16)`,
            }}
          >
            {/* Top Story Progress Segments */}
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((seg) => (
                <div key={seg} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: seg === 0 ? '100%' : seg === 1 ? '68%' : '28%',
                      backgroundColor: seg === 1 ? activePlatform.color : '#FFFFFF',
                      opacity: seg === 2 ? 0.35 : 0.95,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Center Play Button + Animated Audio Equalizer Bars */}
            <div className="flex flex-col items-center justify-center gap-2.5">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all duration-500 sm-core-pulse"
                style={{
                  background: `radial-gradient(circle, ${activePlatform.glow}, rgba(147,51,234,0.25))`,
                }}
              >
                <svg className="ml-0.5 h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              </div>

              {/* Animated Waveform Bars */}
              <div className="flex h-4 items-end gap-1">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span
                    key={bar}
                    className="w-1 rounded-full sm-eq-bar"
                    style={{
                      backgroundColor: bar % 2 === 0 ? activePlatform.color : '#C084FC',
                      animationDelay: `${bar * 0.14}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Abstract Engagement Dots */}
            <div className="flex items-center justify-between pt-1">
              <div className="h-1.5 w-10 rounded-full bg-white/25" />
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span
                  className="h-2 w-2 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: activePlatform.color }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Platform Constellation Nodes */}
        {PLATFORMS.map((platform, idx) => {
          const pos = polarToXY(platform.angle, platform.radius)
          const leftPct = (pos.x / 540) * 100
          const topPct = (pos.y / 480) * 100
          const isActive = idx === activeIndex

          return (
            <button
              key={platform.id}
              type="button"
              aria-label={`Highlight ${platform.id} channel`}
              onMouseEnter={() => {
                setIsHoveringNode(true)
                setActiveIndex(idx)
              }}
              onMouseLeave={() => setIsHoveringNode(false)}
              onFocus={() => {
                setIsHoveringNode(true)
                setActiveIndex(idx)
              }}
              onBlur={() => setIsHoveringNode(false)}
              className="group/node absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: `translate(-50%, -50%) translateZ(${isActive ? 62 : 28}px)`,
                transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                className="relative flex h-13 w-13 sm:h-15 sm:w-15 items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-300 sm-node-bob"
                style={{
                  animationDelay: `${idx * 0.4}s`,
                  color: platform.color,
                  borderColor: isActive ? platform.border : 'rgba(255,255,255,0.14)',
                  background: isActive ? platform.bg : 'rgba(18,18,20,0.88)',
                  boxShadow: isActive
                    ? `0 0 38px ${platform.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`
                    : '0 8px 24px rgba(0,0,0,0.45)',
                  transform: isActive ? 'scale(1.16)' : 'scale(1)',
                }}
              >
                {platform.icon}
                {isActive && (
                  <span
                    className="pointer-events-none absolute -inset-1.5 rounded-[20px] border opacity-60 sm-node-ring"
                    style={{ borderColor: platform.color }}
                  />
                )}
              </div>
            </button>
          )
        })}
      </div>

      <style jsx>{`
        .sm-orbit-slow {
          transform-origin: 270px 240px;
          animation: smSpin 44s linear infinite;
        }
        .sm-orbit-rev {
          transform-origin: 270px 240px;
          animation: smSpinRev 32s linear infinite;
        }
        .sm-beam-active {
          animation: smDash 1.4s linear infinite;
        }
        .sm-beam-idle {
          animation: smDash 5s linear infinite;
        }
        .sm-sonar {
          transform-origin: 270px 240px;
          animation: smSonar 3.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .sm-sonar-delay {
          animation-delay: 1.6s;
        }
        .sm-core-pulse {
          animation: smPulse 2.8s ease-in-out infinite;
        }
        .sm-eq-bar {
          height: 6px;
          animation: smEq 1.1s ease-in-out infinite;
        }
        .sm-node-bob {
          animation: smBob 4.2s ease-in-out infinite;
        }
        .sm-node-ring {
          animation: smRingPulse 1.8s ease-out infinite;
        }
        .sm-float-1 {
          animation: smDrift 4.6s ease-in-out infinite;
        }
        .sm-float-2 {
          animation: smDrift 5.2s ease-in-out 0.8s infinite;
        }
        .sm-float-3 {
          animation: smDrift 4.8s ease-in-out 1.4s infinite;
        }
        .sm-float-4 {
          animation: smDrift 5.4s ease-in-out 0.4s infinite;
        }
        @keyframes smSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes smSpinRev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes smDash {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes smSonar {
          0% { transform: scale(0.85); opacity: 0.65; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes smPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.09); }
        }
        @keyframes smEq {
          0%, 100% { height: 5px; }
          50% { height: 16px; }
        }
        @keyframes smBob {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -5px; }
        }
        @keyframes smRingPulse {
          0% { transform: scale(0.95); opacity: 0.7; }
          100% { transform: scale(1.22); opacity: 0; }
        }
        @keyframes smDrift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
      `}</style>
    </div>
  )
}
