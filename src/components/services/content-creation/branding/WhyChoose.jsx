import {
  Users,
  MessageSquare,
  Briefcase,
  ShieldCheck,
  Layers,
  Check,
} from 'lucide-react'

const reasons = [
  {
    icon: Users,
    title: 'Strategy and Creative Under One In-House Team',
    desc: 'Brand strategy, design, content, and creative production are coordinated within one team — reducing the disconnect that happens when strategy and visual execution are split across providers.',
  },
  {
    icon: MessageSquare,
    title: 'Visual and Verbal Identity Developed Together',
    desc: 'A brand should not look premium while sounding generic. We consider visual identity and communication as connected parts of the same brand experience.',
  },
  {
    icon: Briefcase,
    title: 'Built for Actual Business Use',
    desc: 'We think about how the system works on websites, presentations, social content, advertisements, packaging, print, and other real business applications.',
  },
  {
    icon: ShieldCheck,
    title: 'Existing Brand Equity Is Considered',
    desc: 'A rebrand does not always require starting over. We assess existing recognition and useful brand assets before recommending significant changes.',
  },
  {
    icon: Layers,
    title: 'Connected Creative Services After Branding',
    desc: 'Branding establishes the system, and our related in-house services keep future creative production aligned with the identity.',
    connected: [
      'Graphic design',
      'Content writing',
      'Video production',
      'Motion graphics',
      'Social media content',
      'Marketing creative',
    ],
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Why Businesses Choose Framecipher for Branding
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Coordinated strategy, visual identity, verbal voice, and practical documentation built under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            const isFull = idx === reasons.length - 1
            return (
              <article
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isFull ? 'md:col-span-2' : ''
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
                  {item.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
                  {item.desc}
                </p>

                {item.connected && (
                  <ul className="mt-5 grid gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2 lg:grid-cols-3">
                    {item.connected.map((svc) => (
                      <li key={svc} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
