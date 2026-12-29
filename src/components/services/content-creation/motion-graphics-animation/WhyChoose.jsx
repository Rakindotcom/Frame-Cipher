import { Users, Compass, Palette, Globe, Layers, Check } from 'lucide-react'

const reasons = [
  {
    icon: Users,
    title: 'One In-House Creative Team',
    desc: 'Motion graphics can involve strategy, design, illustration, animation, editing, sound, and content coordination. Framecipher keeps these capabilities within one in-house creative workflow instead of treating every production stage as a separate vendor handoff.',
  },
  {
    icon: Compass,
    title: 'Animation Planned Around the Message',
    desc: 'We do not start with an animation style and force the message into it. We start with what needs to be communicated, then select the visual treatment that supports it.',
  },
  {
    icon: Palette,
    title: 'Brand-Consistent Motion',
    desc: 'Your animation should look like it belongs to your brand. Typography, colour, illustration, transitions, logo treatment, and motion behaviour can be developed around your existing visual identity.',
  },
  {
    icon: Globe,
    title: 'Built for Bangladesh & International Audiences',
    desc: 'We work with businesses in Bangladesh as well as clients targeting international markets — incorporating Bangla-English content where appropriate for local audiences, and structuring international projects around the intended market, language, and platform.',
  },
  {
    icon: Layers,
    title: 'Coordinated With Other Creative Services',
    desc: 'Motion graphics often works alongside other content formats so related assets follow one visual direction instead of being produced independently.',
    coordinated: [
      'Video Production',
      'YouTube Video Production',
      'Graphic Design',
      'Branding',
      'Logo Design',
      'Paid Advertising',
      'Content Writing',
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
            Why Choose Framecipher for Motion Graphics &amp; Animation
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Purpose-built motion design connected to your brand identity and wider marketing system.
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

                {item.coordinated && (
                  <ul className="mt-5 grid gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                    {item.coordinated.map((svc) => (
                      <li key={svc} className="flex items-start gap-2 text-sm text-zinc-200">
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
