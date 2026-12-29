import Link from 'next/link'
import {
  LayoutGrid,
  PenTool,
  Palette,
  Share2,
  Sparkles,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: LayoutGrid,
    num: '01',
    title: 'Graphic Design',
    description:
      'Focuses on business communication and marketing assets such as presentations, pitch decks, company profiles, brochures, catalogues, packaging, print collateral, advertisements, sales materials, and infographics.',
    highlighted: true,
  },
  {
    icon: PenTool,
    num: '02',
    title: 'Logo Design',
    description:
      'Focuses on creating or refining the visual mark that identifies your business.',
    cta: 'Explore Logo Design',
    href: '/services/content-creation/logo-design',
  },
  {
    icon: Palette,
    num: '03',
    title: 'Branding',
    description:
      'Establishes the broader visual identity and brand system. Graphic design applies that identity to specific business and marketing materials.',
    cta: 'Explore Branding Services',
    href: '/services/content-creation/branding',
  },
  {
    icon: Share2,
    num: '04',
    title: 'Social Media Graphics',
    description:
      'Designed around platform formats, recurring content, and social publishing requirements — handled separately from broader business-document, packaging, and print-focused work.',
    cta: 'Explore Social Media Graphics',
    href: '/services/content-creation/social-media-graphics',
  },
  {
    icon: Sparkles,
    num: '05',
    title: 'Motion Graphics & Animation',
    description:
      'Adds movement, transitions, kinetic typography, and visual storytelling to video and digital content.',
    cta: 'Explore Motion Graphics & Animation',
    href: '/services/content-creation/motion-graphics-animation',
  },
]

export default function ServiceEcosystem() {
  return (
    <section
      id="service-ecosystem"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Where Graphic Design Fits With Our Other Creative Services
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Graphic design works alongside several creative disciplines, each serving a distinct purpose. Keeping them clear makes it easier to define the right scope while letting related creative work operate together.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item, idx) => {
            const Icon = item.icon
            const isWide = idx === services.length - 1
            return (
              <article
                key={item.num}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  item.highlighted
                    ? 'border-purple-600/50 bg-[#121214]'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16]'
                } ${isWide ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                {item.cta && item.href && (
                  <div className="mt-6 pt-2">
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
