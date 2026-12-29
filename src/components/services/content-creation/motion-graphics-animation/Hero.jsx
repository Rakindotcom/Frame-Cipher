import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

export default function Hero({ service }) {
  const title = service?.h1 || 'Motion Graphics & Animation Service in Bangladesh'

  return (
    <div className="bg-[#09090B] text-white">
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-24 md:pt-36">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.16),transparent_70%)] blur-[90px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link href="/services" className="shrink-0 transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link
              href="/services/content-creation"
              className="shrink-0 transition-colors hover:text-white"
            >
              Content Creation
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <span className="shrink-0 font-medium text-purple-600">Motion Graphics &amp; Animation</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Some ideas cannot be filmed. A software workflow, data trend, product interface, abstract concept, or internal process may have no physical scene for a camera to capture. That is where motion graphics and animation become useful.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                Framecipher creates motion graphics and animation that turn complex ideas into clear visual stories. We produce explainers, kinetic typography, animated brand assets, data visualizations, product and UI animation, social content, and 2D/3D animation for businesses in Bangladesh and international markets.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get a Free Consultation
                </PosterButton>
                <PosterButton href="/projects#video-work" variant="outline" className="h-[52px]">
                  View Motion Graphics Portfolio
                </PosterButton>
              </div>
            </div>

            {/* Right Pure Visual Motion Graphics & Keyframe Artboard (Zero Text) */}
            <div className="lg:col-span-6" aria-hidden="true">
              <style>{`
                @keyframes fcSpinSlow {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                @keyframes fcSpinReverse {
                  from { transform: rotate(360deg); }
                  to { transform: rotate(0deg); }
                }
                @keyframes fcMorphCore {
                  0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; transform: scale(1) rotate(0deg); }
                  33% { border-radius: 58% 42% 35% 65% / 55% 62% 38% 45%; transform: scale(1.06) rotate(45deg); }
                  66% { border-radius: 40% 60% 62% 38% / 65% 38% 62% 35%; transform: scale(0.95) rotate(90deg); }
                }
                @keyframes fcPlayhead {
                  0% { transform: translateX(0%); }
                  100% { transform: translateX(100%); }
                }
                @keyframes fcFloatOrb {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-10px); }
                }
                @keyframes fcDashFlow {
                  to { stroke-dashoffset: -48; }
                }
                @keyframes fcPulseBar {
                  0%, 100% { transform: scaleY(0.45); opacity: 0.55; }
                  50% { transform: scaleY(1); opacity: 1; }
                }
              `}</style>

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-2xl">
                {/* Main Kinetic Vector Stage */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#09090B]">
                  {/* Subtle precision dot grid */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-35"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
                      backgroundSize: '24px 24px',
                    }}
                  />

                  {/* Ambient radial glow */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(147,51,234,0.22),transparent_62%)]" />

                  {/* Pure SVG Bezier Motion Curves, Orbit Paths & Vector Anchor Handles */}
                  <svg
                    viewBox="0 0 600 410"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="fcMotionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#9333EA" />
                        <stop offset="55%" stopColor="#C084FC" />
                        <stop offset="100%" stopColor="#34D399" />
                      </linearGradient>
                      <linearGradient id="fcCurveSoft" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(147,51,234,0.1)" />
                        <stop offset="50%" stopColor="rgba(192,132,252,0.75)" />
                        <stop offset="100%" stopColor="rgba(52,211,153,0.45)" />
                      </linearGradient>
                      <filter id="fcGlow" x="-40%" y="-40%" width="180%" height="180%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Primary Sweeping Cubic Bezier Motion Path */}
                    <path
                      id="fcMainMotionPath"
                      d="M 62 308 C 145 308, 175 112, 300 205 C 425 298, 455 102, 538 102"
                      stroke="url(#fcCurveSoft)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />

                    {/* Animated Dashed Ghost Trail */}
                    <path
                      d="M 62 308 C 145 308, 175 112, 300 205 C 425 298, 455 102, 538 102"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.2"
                      strokeDasharray="6 10"
                      style={{ animation: 'fcDashFlow 2.4s linear infinite' }}
                    />

                    {/* Bezier Tangent Handle Lines */}
                    <line x1="62" y1="308" x2="150" y2="308" stroke="rgba(192,132,252,0.45)" strokeWidth="1" />
                    <line x1="220" y1="145" x2="380" y2="265" stroke="rgba(192,132,252,0.45)" strokeWidth="1" />
                    <line x1="452" y1="102" x2="538" y2="102" stroke="rgba(52,211,153,0.5)" strokeWidth="1" />

                    {/* Handle Control Dots */}
                    <circle cx="150" cy="308" r="4" fill="#09090B" stroke="#C084FC" strokeWidth="1.5" />
                    <circle cx="220" cy="145" r="4" fill="#09090B" stroke="#C084FC" strokeWidth="1.5" />
                    <circle cx="380" cy="265" r="4" fill="#09090B" stroke="#C084FC" strokeWidth="1.5" />
                    <circle cx="452" cy="102" r="4" fill="#09090B" stroke="#34D399" strokeWidth="1.5" />

                    {/* Anchor Keyframe Squares on Path */}
                    <rect x="56" y="302" width="12" height="12" rx="2.5" fill="#09090B" stroke="#9333EA" strokeWidth="2" />
                    <rect x="532" y="96" width="12" height="12" rx="2.5" fill="#09090B" stroke="#34D399" strokeWidth="2" />

                    {/* Glowing Kinetic Orb Traveling Along Bezier Path */}
                    <circle r="11" fill="url(#fcMotionGrad)" filter="url(#fcGlow)" opacity="0.45">
                      <animateMotion dur="5.2s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.42 0 0.58 1; 0.42 0 0.58 1">
                        <mpath href="#fcMainMotionPath" />
                      </animateMotion>
                    </circle>
                    <circle r="5.5" fill="#FFFFFF">
                      <animateMotion dur="5.2s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.42 0 0.58 1; 0.42 0 0.58 1">
                        <mpath href="#fcMainMotionPath" />
                      </animateMotion>
                    </circle>

                    {/* Outer Concentric Orbital Rings */}
                    <g style={{ transformOrigin: '300px 205px', animation: 'fcSpinSlow 24s linear infinite' }}>
                      <circle cx="300" cy="205" r="126" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 8" />
                      <circle cx="300" cy="79" r="4.5" fill="#9333EA" />
                      <circle cx="426" cy="205" r="3.5" fill="#34D399" />
                    </g>

                    <g style={{ transformOrigin: '300px 205px', animation: 'fcSpinReverse 18s linear infinite' }}>
                      <circle cx="300" cy="205" r="88" stroke="rgba(147,51,234,0.32)" strokeWidth="1.2" strokeDasharray="18 14" />
                      <rect x="295" y="112" width="10" height="10" rx="2" fill="#09090B" stroke="#C084FC" strokeWidth="1.5" transform="rotate(45 300 117)" />
                    </g>
                  </svg>

                  {/* Central Morphing 3D-Glass Kinetic Shape */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div
                      className="relative h-24 w-24 sm:h-28 sm:w-28 border border-white/25 bg-gradient-to-br from-purple-600/80 via-[#18181B]/90 to-emerald-400/35 shadow-[0_0_50px_rgba(147,51,234,0.45)] backdrop-blur-md"
                      style={{ animation: 'fcMorphCore 7s ease-in-out infinite' }}
                    >
                      <div className="absolute inset-3 rounded-full border border-white/20 bg-white/[0.04]" />
                    </div>
                  </div>

                  {/* Floating Mini Visual Motion Primitives (Top-Left & Bottom-Right — Pure Geometry, Zero Text) */}
                  <div
                    className="absolute left-5 top-5 flex items-end gap-1.5 rounded-xl border border-white/[0.1] bg-[#121214]/90 p-3 backdrop-blur-md"
                    style={{ animation: 'fcFloatOrb 4.8s ease-in-out infinite' }}
                  >
                    {[0.6, 1, 0.75, 0.9, 0.5].map((scale, i) => (
                      <span
                        key={i}
                        className={`w-1.5 rounded-full origin-bottom ${
                          i === 1 || i === 3 ? 'bg-purple-600' : 'bg-white/30'
                        }`}
                        style={{
                          height: `${Math.round(scale * 26)}px`,
                          animation: `fcPulseBar ${1.8 + i * 0.25}s ease-in-out infinite`,
                        }}
                      />
                    ))}
                  </div>

                  <div
                    className="absolute bottom-5 right-5 flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#121214]/90 p-2.5 backdrop-blur-md"
                    style={{ animation: 'fcFloatOrb 5.4s ease-in-out infinite 0.8s' }}
                  >
                    <span className="h-3 w-3 rotate-45 rounded-[2px] bg-purple-600" />
                    <span className="h-1 w-8 rounded-full bg-white/15" />
                    <span className="h-3 w-3 rotate-45 rounded-[2px] border border-emerald-400 bg-emerald-400/20" />
                  </div>
                </div>

                {/* Minimal Icon-Only Keyframe Timeline Strip (Zero Text) */}
                <div className="relative overflow-hidden border-t border-white/[0.08] bg-[#121214] px-5 py-4">
                  {/* Animated sweeping playhead */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-5 right-5"
                  >
                    <div
                      className="h-full w-full"
                      style={{ animation: 'fcPlayhead 5.2s linear infinite' }}
                    >
                      <div className="relative h-full w-px bg-purple-600 shadow-[0_0_10px_rgba(147,51,234,0.9)]">
                        <span className="absolute -left-[4px] top-0 h-2.5 w-2.5 rotate-45 rounded-[1px] bg-purple-600" />
                      </div>
                    </div>
                  </div>

                  {/* 3 Clean Keyframe Tracks */}
                  <div className="space-y-2.5">
                    {[
                      { bar: 'left-[8%] w-[64%] bg-purple-600/35 border-purple-600/60', diamonds: ['8%', '38%', '72%'], color: 'bg-purple-600' },
                      { bar: 'left-[20%] w-[58%] bg-white/[0.06] border-white/15', diamonds: ['20%', '52%', '78%'], color: 'bg-white' },
                      { bar: 'left-[14%] w-[72%] bg-emerald-500/20 border-emerald-500/40', diamonds: ['14%', '46%', '86%'], color: 'bg-emerald-400' },
                    ].map((track, idx) => (
                      <div
                        key={idx}
                        className="relative h-4 w-full rounded-md bg-[#09090B] border border-white/[0.05]"
                      >
                        <div className={`absolute top-1 bottom-1 rounded border ${track.bar}`} />
                        {track.diamonds.map((pos) => (
                          <span
                            key={pos}
                            className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] ${track.color}`}
                            style={{ left: pos }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
