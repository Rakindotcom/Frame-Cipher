import {
  Layers,
  Contrast,
  FileCode2,
  Smartphone,
  BookOpen,
  ShieldCheck,
  Check,
} from 'lucide-react'

const variations = [
  {
    icon: Layers,
    title: 'Primary & Secondary Logo',
    items: [
      'Primary logo',
      'Horizontal version',
      'Stacked version',
      'Secondary lockup',
      'Icon-only version',
    ],
  },
  {
    icon: Contrast,
    title: 'Full-Color, Monochrome & Reversed',
    items: [
      'Full-color logo',
      'Black version & white version',
      'Monochrome version',
      'Reversed version for dark backgrounds',
    ],
  },
  {
    icon: FileCode2,
    title: 'Vector & Digital File Formats',
    items: [
      'AI, SVG, EPS & PDF scalable vector files',
      'Transparent PNG exports',
      'Digital JPG exports',
      'Editable source files as agreed in scope',
    ],
  },
  {
    icon: Smartphone,
    title: 'Favicon & App Icon',
    items: [
      'Website favicon',
      'Mobile app icon',
      'Social profile image mark',
      'Simplified small-size digital placements',
    ],
  },
  {
    icon: BookOpen,
    title: 'Basic Usage Guidelines',
    items: [
      'Clear space & minimum size',
      'Approved colors & background use',
      'Logo variations & common misuse examples',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Ownership, Rights & Trademark Note',
    items: [
      'Final ownership & usage rights handled per project agreement',
      'Specific copyright transfer terms confirmed before project start',
      'Logo design is original creative work, not legal trademark clearance',
      'Independent trademark search & legal review recommended before registration',
    ],
  },
]

export default function Deliverables() {
  return (
    <section
      id="deliverables"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Logo Variations &amp; Deliverables
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            The exact deliverables depend on your project scope. Every logo package is structured so your team receives scalable vector files, practical variations, and clear handover documentation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {variations.map((group, idx) => {
            const Icon = group.icon
            return (
              <article
                key={group.title}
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
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {group.items.map((item) => (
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
