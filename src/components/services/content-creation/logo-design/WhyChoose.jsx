import { Eye, Lightbulb, Layers, FolderCheck, Share2 } from 'lucide-react'

const reasons = [
  {
    icon: Eye,
    title: 'Designed for Actual Use',
    desc: 'We consider the places where the logo will appear instead of treating the presentation mockup as the final destination.',
  },
  {
    icon: Lightbulb,
    title: 'Distinct Creative Directions',
    desc: 'We focus on considered concepts rather than overwhelming clients with large numbers of superficial variations.',
  },
  {
    icon: Layers,
    title: 'Practical Logo Systems',
    desc: 'Where required, we develop primary, secondary, icon, monochrome, reversed, and small-size versions.',
  },
  {
    icon: FolderCheck,
    title: 'Production-Ready Files',
    desc: 'Final artwork is prepared for the agreed print and digital applications.',
  },
  {
    icon: Share2,
    title: 'Connected Creative Services',
    desc: 'When a logo project develops into a broader identity or marketing requirement, it connects naturally with our branding, graphic design, content creation, and other creative services.',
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
            Why Businesses Choose Our Logo Design Service
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Practical, scalable visual marks engineered for longevity across print, screen, packaging, and digital products.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            const isWide = idx === reasons.length - 1
            return (
              <article
                key={item.title}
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
                  {item.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300">
                  {item.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
