import {
  Compass,
  Palette,
  MessageSquare,
  BookOpen,
  FolderCheck,
  Check,
} from 'lucide-react'

const groups = [
  {
    icon: Compass,
    title: 'Strategy Deliverables',
    items: [
      'Brand positioning direction & audience definition',
      'Differentiation framework & brand personality',
      'Core values, messaging pillars & strategic recommendations',
    ],
  },
  {
    icon: Palette,
    title: 'Visual Identity Deliverables',
    items: [
      'Primary logo integration or development where included',
      'Secondary logo variations where required',
      'Color palette, typography system & imagery direction',
      'Iconography direction & supporting graphic elements',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Voice & Messaging Deliverables',
    items: [
      'Brand voice framework & tone guidance',
      'Messaging pillars & key messaging',
      'Terminology standards & practical communication examples',
    ],
  },
  {
    icon: BookOpen,
    title: 'Brand Guideline Deliverables',
    items: [
      'Logo, color, typography, imagery & graphic-element rules',
      'Voice guidelines, correct-use & misuse examples',
      'Digital and print considerations',
    ],
  },
  {
    icon: FolderCheck,
    title: 'Final Files & Handoff',
    items: [
      'Editable source files & scalable vector files',
      'Web-ready & print-ready exports',
      'Brand guideline document & organized brand asset library',
      'Ownership & usage rights defined per agreement (legal trademark registration handled separately)',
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
            What You Receive With Our Branding Service
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            The exact deliverables depend on your selected scope. Every branding handoff is organized so your internal team or future creative partners can apply the identity without rebuilding from scratch.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, idx) => {
            const Icon = group.icon
            const isWide = idx === groups.length - 1
            return (
              <article
                key={group.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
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
                <ul
                  className={`mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 ${
                    isWide ? 'grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-2.5' : ''
                  }`}
                >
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
