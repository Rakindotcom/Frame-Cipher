import Link from 'next/link'
import { PenTool, Palette, LayoutGrid, Check, ArrowRight } from 'lucide-react'

const roles = [
  {
    icon: PenTool,
    num: '01',
    title: 'Logo Design',
    description:
      'Logo design focuses on the visual mark that identifies your business. It may include a wordmark, symbol, combination mark, lettermark, emblem, or responsive logo variations depending on the project.',
    items: [
      'Wordmarks, symbols & lettermarks',
      'Combination marks & emblems',
      'Responsive & icon-only variations',
      'Vector source files & usage basics',
    ],
    cta: 'Explore Logo Design',
    href: '/services/content-creation/logo-design',
    highlighted: true,
  },
  {
    icon: Palette,
    num: '02',
    title: 'Branding',
    description:
      'Branding develops the broader identity system around the logo. A logo can be the starting point for a broader branding project, but logo design and complete branding are scoped separately.',
    items: [
      'Brand colors & typography system',
      'Imagery direction & graphic elements',
      'Brand guidelines & visual consistency rules',
      'Broader brand identity applications',
    ],
    cta: 'Explore Branding Services',
    href: '/services/content-creation/branding',
    highlighted: false,
  },
  {
    icon: LayoutGrid,
    num: '03',
    title: 'Graphic Design',
    description:
      'Graphic design applies the logo and brand identity to business and marketing materials across digital and print touchpoints.',
    items: [
      'Pitch decks & company profiles',
      'Brochures & packaging',
      'Advertisements & sales materials',
      'Corporate documents',
    ],
    cta: 'Explore Graphic Design Services',
    href: '/services/content-creation/graphic-design',
    highlighted: false,
  },
]

export default function ServiceEcosystem() {
  return (
    <section
      id="service-distinction"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Logo Design vs. Branding vs. Graphic Design
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            These services are closely connected, but they solve different problems. Keeping them distinct helps define the right scope while allowing them to work together when a project requires multiple creative disciplines.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <article
                key={role.num}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-colors duration-200 hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  role.highlighted
                    ? 'border-purple-600/50 bg-[#121214]'
                    : 'border-white/[0.08] bg-[#121214] hover:border-white/[0.16]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {role.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {role.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {role.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={role.href}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                  >
                    <span>{role.cta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
