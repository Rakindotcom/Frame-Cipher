import {
  ShoppingCart,
  Users,
  Layers,
  Sliders,
  ClipboardCheck,
  Globe,
} from 'lucide-react'

const reasons = [
  {
    icon: ShoppingCart,
    title: 'Photography Planned Around the Buying Context',
    desc: "We don't treat product photography as simply taking attractive pictures. The shoot is planned around where the images will appear and what buyers need to understand.",
  },
  {
    icon: Users,
    title: 'One Creative Team Across Content',
    desc: 'Product photography connects with graphic design, motion graphics, video, social content, advertising, and product copy when a project requires multiple creative assets.',
  },
  {
    icon: Layers,
    title: 'Consistent Production Across Product Catalogs',
    desc: 'For larger catalogs, consistent lighting, framing, styling, and editing matter as much as individual image quality.',
  },
  {
    icon: Sliders,
    title: 'Platform-Aware Production',
    desc: 'Marketplace and ecommerce requirements are considered before the shoot rather than discovered after the images are finished.',
  },
  {
    icon: ClipboardCheck,
    title: 'Clear Scope Before Production',
    desc: 'We define the product quantity, shot types, image count, styling requirements, and delivery format before production starts.',
  },
  {
    icon: Globe,
    title: 'Bangladesh-Based, Internationally Available',
    desc: 'Our team works with businesses in Bangladesh and supports remote production workflows for international clients where products and production logistics allow.',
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
            Why Choose Framecipher for Product Photography
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Catalog consistency, marketplace compliance, and in-house creative coordination from brief to retouched export.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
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
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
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
