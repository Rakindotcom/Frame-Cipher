import {
  Compass,
  Lightbulb,
  PenTool,
  Layers,
  RefreshCw,
  FolderCheck,
  Check,
} from 'lucide-react'

const services = [
  {
    icon: Compass,
    title: 'Logo Discovery & Creative Direction',
    description:
      'Before developing concepts, we establish what the logo needs to communicate and where it will be used so a clear creative direction is agreed before detailed design begins.',
    items: [
      'Business, brand & audience discovery',
      'Industry, category & competitor visual review',
      'Logo usage & application requirements',
      'Initial style, typography & color direction',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Logo Concept Development',
    description:
      'We develop distinct creative directions based on the approved brief, each with a clear visual rationale rather than presenting large numbers of minor variations.',
    items: [
      'Symbol-based marks & abstract marks',
      'Wordmarks & lettermarks',
      'Combination marks, monograms & emblems',
    ],
  },
  {
    icon: PenTool,
    title: 'Wordmarks, Symbols & Combination Marks',
    description:
      'Different businesses benefit from different logo structures depending on the brand name, application requirements, and intended audience.',
    items: [
      'Wordmarks, lettermarks & monograms',
      'Symbol or icon marks & combination marks',
      'Emblem-style logos & responsive logo systems',
      'Simplified digital icons',
    ],
  },
  {
    icon: Layers,
    title: 'Logo Refinement & Responsive Variations',
    description:
      'Once a direction is selected, we refine the design into a practical logo system so the mark remains useful across every layout and application.',
    items: [
      'Primary, secondary/stacked & horizontal logos',
      'Icon-only mark & simplified responsive version',
      'Full-color, monochrome & reversed versions',
      'Small-size variation',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Logo Redesign & Refresh',
    description:
      'An existing logo does not always need to be replaced completely. We assess the current mark to determine whether a focused refresh or a substantial redesign makes sense based on existing brand recognition.',
    items: [
      'Proportion, shape & visual balance improvements',
      'Typography & color modernization',
      'Small-size performance & modern usability',
    ],
  },
  {
    icon: FolderCheck,
    title: 'File Preparation & Usage Guidelines',
    description:
      'A logo is only useful if your team can use it correctly after delivery. We prepare the agreed final files and basic usage guidance where included in scope.',
    items: [
      'Clear space & minimum size rules',
      'Color & background usage rules',
      'Incorrect usage examples & logo variations',
      'Digital and print file applications',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Logo Design Services
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Structured logo discovery, concept development, refinement, and production-ready file handover.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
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
                  {service.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {service.items.map((item) => (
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
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
