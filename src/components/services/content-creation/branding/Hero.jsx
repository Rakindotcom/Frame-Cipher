import Link from 'next/link'
import { ChevronRight, Check, Layers } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const touchpoints = [
  'Website pages & product interfaces',
  'Social media & advertisements',
  'Presentations & sales proposals',
  'Packaging & business documents',
  'Emails, videos & customer communications',
  'Storefronts and signage',
]

const systemDefines = [
  'Brand positioning, audience & market direction',
  'Brand personality & differentiation',
  'Logo system, color palette & typography',
  'Imagery, photography direction & iconography',
  'Graphic elements, brand voice & messaging framework',
  'Usage guidelines & digital/print applications',
]

const beyondLogoQuestions = [
  'Which colors should be used with the logo?',
  'Which font should appear on the website?',
  'How should a presentation or pitch deck look?',
  'What type of photography fits the business?',
  'Should social content sound formal or conversational?',
  'Which words should the brand use repeatedly?',
  'Which visual elements can appear without the logo?',
  'How should the identity work on a dark background or in print?',
  'How should another designer apply the identity six months later?',
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Branding Service in Bangladesh'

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
            <span className="shrink-0 font-medium text-purple-600">Branding</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white md:text-lg">
                Build a Brand That Looks Consistent, Sounds Distinct, and Feels Credible
              </p>

              <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-zinc-200">
                Your brand is more than a logo. It is the system behind how your business looks, speaks, and shows up across every customer touchpoint. Framecipher provides branding services that bring strategy, visual identity, brand voice, and practical guidelines together into one cohesive brand system.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                Whether you are launching a new business, growing an existing brand, or preparing for a rebrand, we create brand identities designed for real-world use across websites, social media, marketing materials, packaging, presentations, and other business channels.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Start Your Branding Project
                </PosterButton>
                <PosterButton href="/projects#graphics-work" variant="outline" className="h-[52px]">
                  View Our Branding Work
                </PosterButton>
              </div>
            </div>

            {/* Right Pure Visual Brand Identity System Bento Board (Zero Explanatory Text) */}
            <div className="lg:col-span-6" aria-hidden="true">
              <style>{`
                @keyframes fcBrandFloat {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-5px); }
                }
                @keyframes fcVoiceBar {
                  0%, 100% { transform: scaleY(0.45); }
                  50% { transform: scaleY(1); }
                }
              `}</style>

              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-4 sm:p-5 shadow-2xl">
                <div className="grid grid-cols-12 gap-3.5">
                  {/* Top-Left: Geometric Mark with Clear-Space Grid */}
                  <div
                    className="col-span-7 relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]"
                    style={{ animation: 'fcBrandFloat 6s ease-in-out infinite' }}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.22),transparent_65%)]" />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-dashed border-white/20">
                      <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none">
                        <rect x="12" y="12" width="24" height="56" rx="6" fill="#FFFFFF" />
                        <rect x="44" y="12" width="24" height="24" rx="6" fill="#9333EA" />
                        <circle cx="56" cy="56" r="12" fill="#34D399" />
                      </svg>
                    </div>
                  </div>

                  {/* Top-Right: Color System Architectural Swatch Stack */}
                  <div className="col-span-5 grid grid-rows-4 gap-2 rounded-xl border border-white/[0.08] bg-[#09090B] p-2.5">
                    <div className="rounded-lg bg-purple-600 shadow-inner" />
                    <div className="rounded-lg bg-[#C084FC]" />
                    <div className="rounded-lg bg-emerald-400" />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-white" />
                      <div className="rounded-lg border border-white/15 bg-[#18181B]" />
                    </div>
                  </div>

                  {/* Middle-Left: Typography Hierarchy Specimen Silhouette */}
                  <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#18181B] p-4">
                    <div className="font-heading text-4xl font-semibold leading-none tracking-tight text-white">
                      Aa
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="h-2.5 w-full rounded bg-white/80" />
                      <div className="h-2 w-4/5 rounded bg-white/35" />
                      <div className="h-1.5 w-3/5 rounded bg-white/15" />
                    </div>
                  </div>

                  {/* Middle-Right: Brand Voice Waveform + Geometric Pattern Motif */}
                  <div className="col-span-7 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.08] bg-[#18181B] p-4">
                    {/* Voice Waveform */}
                    <div className="flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#09090B] p-3">
                      {[32, 65, 92, 54, 80, 42, 70].map((h, i) => (
                        <span
                          key={i}
                          className={`w-1.5 rounded-full origin-center ${
                            i === 2 || i === 4 ? 'bg-purple-600' : 'bg-white/35'
                          }`}
                          style={{
                            height: `${Math.round(h * 0.48)}px`,
                            animation: `fcVoiceBar ${1.6 + i * 0.2}s ease-in-out infinite`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Brand Pattern Motif */}
                    <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/[0.06] bg-[#09090B] p-3">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                        <span
                          key={cell}
                          className={`aspect-square rounded-[4px] ${
                            cell === 4
                              ? 'bg-purple-600'
                              : cell === 0 || cell === 8
                              ? 'bg-emerald-400/70'
                              : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Bottom Full-Width: Unified Touchpoint Strip (Web + Card + Packaging) */}
                  <div className="col-span-12 grid grid-cols-3 gap-3 rounded-xl border border-white/[0.08] bg-[#09090B] p-3">
                    <div className="rounded-lg border border-white/[0.08] bg-[#121214] p-2.5 space-y-1.5">
                      <div className="flex gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
                      </div>
                      <div className="h-6 rounded bg-gradient-to-r from-purple-600/60 to-transparent" />
                      <div className="h-1.5 w-3/4 rounded bg-white/20" />
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-purple-600/40 bg-[#121214] p-2.5">
                      <span className="h-7 w-7 shrink-0 rounded-md bg-purple-600" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-1.5 w-full rounded bg-white/70" />
                        <div className="h-1.5 w-2/3 rounded bg-white/25" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#121214] p-2.5">
                      <div className="space-y-1.5 w-2/3">
                        <div className="h-1.5 w-4/5 rounded bg-white/70" />
                        <div className="h-1.5 w-1/2 rounded bg-emerald-400/70" />
                      </div>
                      <span className="h-6 w-6 rounded-full border-2 border-purple-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branding Built Around Your Business + What Branding Means Beyond a Logo */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl space-y-16">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                Branding Built Around Your Business and Customer Experience
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                Branding should not exist only inside a presentation or brand book. Customers experience a business across websites, social media, packaging, proposals, emails, and videos — and our branding service creates the documented system behind every visual and verbal decision.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6">
                <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                  Where Customers Experience Your Brand
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {touchpoints.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6">
                <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                  What Your Brand System Defines
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {systemDefines.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* What Branding Means Beyond a Logo */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <Layers className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <div className="mt-5 max-w-3xl">
              <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                What Branding Means Beyond a Logo
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                A logo identifies a business. Branding gives that identity context. A logo alone cannot answer the everyday visual and verbal questions your team faces — a complete brand system can.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 border-t border-white/[0.06] pt-6 sm:grid-cols-2 lg:grid-cols-3">
              {beyondLogoQuestions.map((q) => (
                <li key={q} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
