import Link from 'next/link'
import { ChevronRight, Check } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const realWorldEnvironments = [
  'Reduced to a small digital icon',
  'Printed in one color',
  'Placed on a dark background',
  'Used without a tagline',
  'Applied to packaging or signage',
  'Reproduced in print',
  'Used across different digital platforms',
  'Combined with other brand elements',
]

const designConsiderations = [
  'Brand positioning',
  'Target audience',
  'Industry and category',
  'Competitor visual language',
  'Logo application requirements',
  'Typography & color usage',
  'Scalability',
  'Digital and print production',
  'Future brand requirements',
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Logo Design Service in Bangladesh'

  return (
    <div className="bg-[#09090B] text-white">
      {/* Main Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-24 md:pt-36">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.16),transparent_70%)] blur-[90px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          {/* Canonical Single-Line Breadcrumb */}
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
            <span className="shrink-0 font-medium text-purple-600">Logo Design</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Your logo needs to work beyond the presentation mockup. It may appear on a website, social profile, business card, packaging, signage, presentation, mobile app, or small digital icon — and it needs to remain clear and recognizable across those different contexts.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                Framecipher provides logo design service for businesses that need a new logo, a professional redesign, or a practical logo system built for real-world use. We develop distinctive logo concepts, refine the selected direction into scalable vector artwork, create the required variations, and prepare the final files for print and digital use.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get a Free Consultation
                </PosterButton>
                <PosterButton href="/projects#graphics-work" variant="outline" className="h-[52px]">
                  View Logo Design Portfolio
                </PosterButton>
              </div>
            </div>

            {/* Right Pure Visual Vector Construction & Responsive Mark Artboard (Zero Text) */}
            <div className="lg:col-span-6" aria-hidden="true">
              <style>{`
                @keyframes fcLogoPulse {
                  0%, 100% { opacity: 0.45; }
                  50% { opacity: 0.95; }
                }
                @keyframes fcGridDrift {
                  to { stroke-dashoffset: -36; }
                }
              `}</style>

              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-2xl">
                {/* Primary Golden-Ratio Vector Construction Canvas */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#09090B]">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.2),transparent_62%)]" />

                  <svg
                    viewBox="0 0 600 410"
                    className="h-full w-full"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="fcMarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="55%" stopColor="#C084FC" />
                        <stop offset="100%" stopColor="#9333EA" />
                      </linearGradient>
                    </defs>

                    {/* Architectural Grid Lines */}
                    {[120, 210, 300, 390, 480].map((x) => (
                      <line key={`vx-${x}`} x1={x} y1="24" x2={x} y2="386" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    ))}
                    {[85, 145, 205, 265, 325].map((y) => (
                      <line key={`hy-${y}`} x1="40" y1={y} x2="560" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    ))}

                    {/* 45-degree Construction Diagonals */}
                    <line x1="120" y1="25" x2="480" y2="385" stroke="rgba(192,132,252,0.16)" strokeWidth="1" strokeDasharray="4 6" style={{ animation: 'fcGridDrift 4s linear infinite' }} />
                    <line x1="480" y1="25" x2="120" y2="385" stroke="rgba(192,132,252,0.16)" strokeWidth="1" strokeDasharray="4 6" style={{ animation: 'fcGridDrift 4s linear infinite' }} />

                    {/* Concentric Ratio Construction Circles */}
                    <circle cx="300" cy="205" r="144" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
                    <circle cx="300" cy="205" r="102" stroke="rgba(147,51,234,0.35)" strokeWidth="1.2" strokeDasharray="6 6" />
                    <circle cx="300" cy="205" r="60" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                    <circle cx="240" cy="205" r="60" stroke="rgba(192,132,252,0.2)" strokeWidth="1" />
                    <circle cx="360" cy="205" r="60" stroke="rgba(192,132,252,0.2)" strokeWidth="1" />

                    {/* Clear-Space Bounding Frame */}
                    <rect x="198" y="103" width="204" height="204" rx="28" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="3 5" />

                    {/* Sculptural Geometric Vector Mark (Precision Interlocking Monogram) */}
                    <path
                      d="M 240 145 H 360 V 185 H 280 V 210 H 335 V 250 H 280 V 265 H 240 Z"
                      fill="url(#fcMarkGrad)"
                    />
                    <path
                      d="M 360 205 A 60 60 0 0 1 300 265 H 280 V 230 H 300 A 25 25 0 0 0 325 205 Z"
                      fill="#9333EA"
                    />
                    <circle cx="348" cy="253" r="12" fill="#34D399" />

                    {/* Vector Anchor Nodes & Bezier Handles */}
                    {[
                      [240, 145],
                      [360, 145],
                      [360, 185],
                      [240, 265],
                      [300, 265],
                    ].map(([cx, cy], i) => (
                      <rect
                        key={i}
                        x={cx - 4}
                        y={cy - 4}
                        width="8"
                        height="8"
                        rx="1.5"
                        fill="#09090B"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        style={{ animation: `fcLogoPulse ${2.6 + i * 0.3}s ease-in-out infinite` }}
                      />
                    ))}
                  </svg>
                </div>

                {/* Responsive Color, Monochrome, Reversed & App Icon Variation Strip (Zero Text) */}
                <div className="grid grid-cols-4 gap-3 border-t border-white/[0.08] bg-[#121214] p-4">
                  {/* Dark Full Color */}
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-white/[0.08] bg-[#09090B]">
                    <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
                      <path d="M16 14H48V24H26V30H42V40H26V50H16V14Z" fill="#FFFFFF" />
                      <circle cx="44" cy="44" r="6" fill="#9333EA" />
                    </svg>
                  </div>

                  {/* Brand Purple Reversed */}
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-purple-600/50 bg-purple-600">
                    <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
                      <path d="M16 14H48V24H26V30H42V40H26V50H16V14Z" fill="#FFFFFF" />
                      <circle cx="44" cy="44" r="6" fill="#09090B" />
                    </svg>
                  </div>

                  {/* Crisp Light Monochrome */}
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-white/20 bg-zinc-100">
                    <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none">
                      <path d="M16 14H48V24H26V30H42V40H26V50H16V14Z" fill="#09090B" />
                      <circle cx="44" cy="44" r="6" fill="#09090B" />
                    </svg>
                  </div>

                  {/* Micro App Icon / Favicon Scale */}
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-white/[0.08] bg-[#18181B]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-600/50 bg-[#09090B] shadow-lg">
                      <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                        <path d="M16 14H48V24H26V30H42V40H26V50H16V14Z" fill="#FFFFFF" />
                        <circle cx="44" cy="44" r="6" fill="#34D399" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Design Built for Real-World Use */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Logo Design Built for Real-World Use
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A logo should not only look good when presented large on a screen. That is why we consider the actual environments where the logo will be used before finalizing the design. The result is not just a polished logo file — it is a usable visual mark that can become a consistent foundation for your brand.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Where Your Logo Must Perform
              </h3>
              <ul className="mt-5 grid gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {realWorldEnvironments.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                What Our Approach Considers
              </h3>
              <ul className="mt-5 grid gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                {designConsiderations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}
