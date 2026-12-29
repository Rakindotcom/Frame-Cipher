import Link from 'next/link'
import {
  Compass,
  Palette,
  Type,
  Camera,
  Sparkles,
  MessageSquare,
  BookOpen,
  RefreshCw,
  Check,
  ArrowRight,
} from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const systemLayers = [
  {
    icon: Compass,
    title: 'Brand Strategy & Positioning',
    description:
      'Establishes what the brand represents and how it competes so visual decisions connect to actual business direction — best for new brands and repositioning.',
    items: [
      'Audience definition, market positioning & competitor review',
      'Brand differentiation, personality & core values',
      'Brand attributes, messaging pillars & strategic direction',
    ],
    cta: 'Discuss Brand Strategy',
    href: '/contact',
  },
  {
    icon: Palette,
    title: 'Visual Identity & Color System',
    description:
      'Translates strategy into a cohesive visual language with primary, secondary, accent, background, and text colors across digital and print contrast combinations.',
    items: [
      'Logo integration or development & layout direction',
      'Primary, secondary, accent, background & text color palette',
      'Digital & print color specs with contrast rules',
    ],
  },
  {
    icon: Type,
    title: 'Typography System',
    description:
      'Establishes hierarchy, readability, personality, and consistency so future designers never pick random fonts piece by piece.',
    items: [
      'Primary & supporting typefaces with fallback considerations',
      'Heading, body & display hierarchy with weight rules',
      'Digital and print typography usage guidance',
    ],
  },
  {
    icon: Camera,
    title: 'Imagery, Photography & Graphic Elements',
    description:
      'Defines photography direction, lighting, composition, illustration style, iconography, shapes, patterns, and supporting motifs that make your brand recognizable without placing the logo everywhere.',
    items: [
      'Photography style, lighting, cropping & subject tone',
      'Illustration style & stock-image selection rules',
      'Icon style, graphic shapes, lines, patterns & motifs',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Brand Voice & Messaging Framework',
    description:
      'Defines how the brand communicates across headlines, emails, social captions, and proposals — coordinated with our Content Writing Services when needed.',
    items: [
      'Tone of voice, formality level & personality in writing',
      'Core messages, messaging pillars & terminology standards',
      'Preferred language, words to avoid & real examples',
    ],
    cta: 'Explore Content Writing Services',
    href: '/services/content-writing',
  },
  {
    icon: BookOpen,
    title: 'Brand Guidelines Documentation',
    description:
      'A practical working tool that removes repeated decisions, protects consistency as teams grow, and makes external collaboration effortless.',
    items: [
      'Logo, color, typography, imagery & voice rules',
      'Correct usage examples & misuse examples',
      'Digital and print production guidance built to evolve',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Rebranding & Brand Refresh',
    description:
      'Helps established businesses evolve without automatically throwing away valuable brand recognition.',
    items: [
      'Existing brand audit, competitive review & stakeholder alignment',
      'Positioning reassessment, identity refinement & voice updates',
      'Transition planning & legacy asset migration guidance',
    ],
  },
]

const guidelineBenefits = [
  'Removes repeated everyday design and copy decisions',
  'Protects consistency as internal teams grow',
  'Makes external collaboration with agencies, developers & printers easier',
  'Creates a clear reference for future design without starting from zero',
  'Structured so the brand system can evolve with new products and markets',
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              What a Complete Brand System &amp; Our Branding Services Include
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              Every layer of strategy, visual identity, verbal voice, and practical documentation engineered to work together as one system.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {systemLayers.map((layer, idx) => {
              const Icon = layer.icon
              const isLastFull = idx === systemLayers.length - 1
              return (
                <article
                  key={layer.title}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                    isLastFull ? 'md:col-span-2 lg:col-span-3' : ''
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
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                      {layer.title}
                    </h3>
                    <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
                      {layer.description}
                    </p>
                    <ul
                      className={`mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 ${
                        isLastFull ? 'grid sm:grid-cols-3 sm:gap-x-6 sm:space-y-0' : ''
                      }`}
                    >
                      {layer.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {layer.cta && layer.href && (
                    <div className="mt-6 pt-2">
                      {layer.href === '/contact' ? (
                        <PosterButton href="/contact" variant="outline" className="w-full min-h-[44px]">
                          {layer.cta}
                        </PosterButton>
                      ) : (
                        <Link
                          href={layer.href}
                          className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                        >
                          <span>{layer.cta}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>

        {/* Why Brand Guidelines Are a Working Tool */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <Sparkles className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="mt-5 font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
            Why Brand Guidelines Are a Working Tool, Not Just a Document
          </h3>
          <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
            A brand guideline document that nobody uses has limited value. The purpose of guidelines is to make future brand decisions faster, clearer, and consistent across every contributor.
          </p>
          <ul className="mt-6 grid gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-2 lg:grid-cols-3">
            {guidelineBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
