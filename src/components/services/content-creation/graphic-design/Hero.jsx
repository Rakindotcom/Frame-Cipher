import Link from 'next/link'
import { ChevronRight, Check, Layers } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const approachPoints = [
  'Your existing brand identity and visual guidelines',
  'Target audience and intended use',
  'Content hierarchy and key information',
  'Design format and dimensions',
  'Print or digital production requirements',
  'Required file formats',
  'Future editing or reuse',
  'Consistency with your other business materials',
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Graphic Design Service in Bangladesh'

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
            <span className="shrink-0 font-medium text-purple-600">Graphic Design</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                Pitch decks, brochures, packaging, business materials, and advertisements should feel like parts of the same brand, not disconnected designs created one at a time.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                Our graphic design service turns your existing brand assets and approved content into clear, professional, production-ready designs for print and digital use. We design individual assets, multi-page business documents, packaging, marketing materials, and coordinated design sets around your brand, audience, message, and intended use.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get a Free Consultation
                </PosterButton>
                <PosterButton href="/projects#graphics-work" variant="outline" className="h-[52px]">
                  View Graphic Design Portfolio
                </PosterButton>
              </div>
            </div>

            {/* Right Pure Visual Editorial, Print & Packaging Layout Artboard (Zero Text) */}
            <div className="lg:col-span-6" aria-hidden="true">
              <style>{`
                @keyframes fcLayoutFloat {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-6px); }
                }
              `}</style>

              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-2xl">
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#09090B] p-6 sm:p-8">
                  {/* Editorial Grid Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />

                  {/* Print Crop & Registration Marks in 4 Corners */}
                  <svg viewBox="0 0 600 410" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
                    <path d="M24 36V18M12 24H30" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                    <path d="M576 36V18M570 24H588" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                    <path d="M24 374V392M12 386H30" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                    <path d="M576 374V392M570 386H588" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                    {/* Packaging Dieline Accent */}
                    <rect
                      x="38"
                      y="38"
                      width="524"
                      height="334"
                      rx="16"
                      stroke="rgba(147,51,234,0.28)"
                      strokeWidth="1"
                      strokeDasharray="6 6"
                    />
                  </svg>

                  {/* Coordinated Multi-Asset Composition */}
                  <div className="relative z-10 grid h-full grid-cols-12 items-center gap-4">
                    {/* Left: 16:9 Pitch Deck Slide Mockup */}
                    <div
                      className="col-span-7 flex flex-col justify-between rounded-xl border border-white/[0.12] bg-[#121214] p-4 shadow-xl"
                      style={{ animation: 'fcLayoutFloat 5.5s ease-in-out infinite' }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="h-2.5 w-14 rounded-full bg-purple-600" />
                        <div className="flex gap-1">
                          <span className="h-2 w-2 rounded-full bg-white/30" />
                          <span className="h-2 w-2 rounded-full bg-purple-600" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>
                      </div>

                      <div className="my-4 space-y-2">
                        <div className="h-3.5 w-4/5 rounded bg-white/85" />
                        <div className="h-2 w-3/5 rounded bg-white/25" />
                      </div>

                      {/* Mini Slide Infographic Bars */}
                      <div className="grid grid-cols-12 gap-2.5 rounded-lg border border-white/[0.06] bg-[#09090B] p-3">
                        <div className="col-span-7 flex items-end gap-1.5 h-16">
                          {[35, 55, 48, 74, 66, 95].map((h, i) => (
                            <span
                              key={i}
                              className={`flex-1 rounded-t-sm ${
                                i === 5 ? 'bg-purple-600' : i === 3 ? 'bg-emerald-400/75' : 'bg-white/20'
                              }`}
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                        <div className="col-span-5 flex flex-col justify-between">
                          <div className="h-6 rounded bg-purple-600/25 border border-purple-600/50" />
                          <div className="h-2 w-full rounded bg-white/15" />
                          <div className="h-2 w-3/4 rounded bg-white/10" />
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Brochure Spread + Packaging Cube */}
                    <div className="col-span-5 flex flex-col gap-3.5">
                      {/* Multi-Page Brochure Spread */}
                      <div
                        className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.12] bg-white/[0.08] shadow-xl"
                        style={{ animation: 'fcLayoutFloat 6.2s ease-in-out infinite 0.5s' }}
                      >
                        <div className="bg-[#18181B] p-3 space-y-2">
                          <div className="h-10 rounded-md bg-gradient-to-br from-purple-600/70 to-purple-600/20" />
                          <div className="h-1.5 w-full rounded bg-white/25" />
                          <div className="h-1.5 w-2/3 rounded bg-white/15" />
                        </div>
                        <div className="bg-[#121214] p-3 space-y-2">
                          <div className="h-2 w-3/4 rounded bg-white/75" />
                          <div className="h-1.5 w-full rounded bg-white/15" />
                          <div className="h-1.5 w-5/6 rounded bg-white/15" />
                          <div className="mt-2 h-5 rounded bg-emerald-400/20 border border-emerald-400/40" />
                        </div>
                      </div>

                      {/* Packaging Box & Label Preview */}
                      <div
                        className="flex items-center justify-between rounded-xl border border-white/[0.12] bg-[#121214] p-3.5 shadow-xl"
                        style={{ animation: 'fcLayoutFloat 5s ease-in-out infinite 1s' }}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-purple-600/50 bg-gradient-to-br from-purple-600/35 to-[#09090B]">
                          <div className="h-5 w-5 rotate-45 rounded-sm border-2 border-white" />
                        </div>
                        <div className="flex-1 pl-3 space-y-1.5">
                          <div className="h-2 w-4/5 rounded bg-white/70" />
                          <div className="h-1.5 w-1/2 rounded bg-purple-600/70" />
                          <div className="flex gap-1 pt-1">
                            <span className="h-2 w-4 rounded-sm bg-white/20" />
                            <span className="h-2 w-2 rounded-sm bg-white/20" />
                            <span className="h-2 w-5 rounded-sm bg-white/20" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Color Swatch & Print/Digital Swatch Bar (Zero Text) */}
                <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#121214] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-purple-600" />
                    <span className="h-4 w-4 rounded-full bg-emerald-400" />
                    <span className="h-4 w-4 rounded-full bg-white" />
                    <span className="h-4 w-4 rounded-full border border-white/20 bg-[#18181B]" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-10 rounded-full bg-purple-600" />
                    <span className="h-1.5 w-6 rounded-full bg-white/20" />
                    <span className="h-1.5 w-4 rounded-full bg-emerald-400/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built Around Your Brand + One Brand Across Every Business Material */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl space-y-16">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                  Graphic Design Built Around Your Brand and Business Needs
                </h2>
                <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                  Effective graphic design does more than make a business look professional. It helps people understand information, recognize your brand, and navigate your message. A pitch deck needs a clear visual hierarchy, a company profile needs to communicate capabilities, a brochure needs to organize information, packaging needs to work on a physical product, and an advertisement needs to communicate quickly.
                </p>
                <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                  That is why we consider the purpose of each asset before developing its visual direction — creating designs that work individually while fitting into one consistent visual system.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-7">
                  <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                    What Our Approach Takes Into Account
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {approachPoints.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* One Brand Across Every Business Material */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <Layers className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h2 className="mt-5 font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
              One Brand Across Every Business Material
            </h2>
            <p className="mt-3 max-w-4xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Businesses often need presentations, brochures, packaging, sales materials, advertisements, and corporate documents at different times. Without a consistent design approach, these assets can start to look like they came from different businesses. We apply consistent principles across typography, color, imagery, layouts, icons, spacing, and supporting graphic elements — especially valuable across product launches, campaigns, events, sales processes, and recurring communication.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
