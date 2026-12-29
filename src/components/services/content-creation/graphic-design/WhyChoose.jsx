import { Briefcase, Layers, Printer, Sliders, Share2 } from 'lucide-react'

const reasons = [
  {
    icon: Briefcase,
    title: 'Business-Focused Design',
    desc: 'We design around what the asset needs to communicate, not just how it should look.',
  },
  {
    icon: Layers,
    title: 'Consistent Visual Systems',
    desc: 'When several assets are required, we create a connected visual direction instead of treating every piece as an isolated project.',
  },
  {
    icon: Printer,
    title: 'Production-Ready Delivery',
    desc: 'The final artwork is prepared for its intended use, whether that means print production, digital publishing, presentation, advertising, or packaging.',
  },
  {
    icon: Sliders,
    title: 'Flexible Project Scope',
    desc: 'You can start with one defined asset, commission a larger design project, or use recurring design support based on your needs.',
  },
  {
    icon: Share2,
    title: 'Connected Creative Support',
    desc: 'Graphic design works alongside branding, content, advertising, social media, video, and other creative services so larger projects stay coordinated under one roof.',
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
            Why Businesses Choose Our Graphic Design Service
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Clear visual hierarchy, brand consistency, and production-ready artwork for real print and digital workflows.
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
