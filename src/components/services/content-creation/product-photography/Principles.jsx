import { Eye, ZoomIn, Image as ImageIcon, Layers, Sliders } from 'lucide-react'

const principles = [
  {
    icon: Eye,
    title: 'Show the Product Clearly',
    description:
      'The product remains the visual focus. Lighting and composition reveal its shape, finish, construction, and important features without unnecessary distractions.',
  },
  {
    icon: ZoomIn,
    title: 'Make Important Details Visible',
    description:
      'Texture, stitching, materials, controls, packaging, finishes, and functional elements matter during a buying decision. Detail photography gives those elements their own visual space.',
  },
  {
    icon: ImageIcon,
    title: 'Show the Product in Context',
    description:
      'A clean studio image shows what the product is. A lifestyle image shows how it fits into a real environment or use case — both serving distinct purposes within the same listing or campaign.',
  },
  {
    icon: Layers,
    title: 'Keep the Catalog Consistent',
    description:
      'Products photographed with inconsistent lighting, framing, backgrounds, or color treatment make an online store feel disorganized. We use planned shot lists and consistent production standards across related products.',
  },
  {
    icon: Sliders,
    title: 'Prepare Images for Their Actual Use',
    description:
      'Amazon, Daraz, Shopify stores, social media, advertising campaigns, catalogs, and websites each have different technical and creative requirements accounted for before production begins.',
  },
]

export default function Principles() {
  return (
    <section
      id="principles"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Makes Product Photography Effective for Online Selling
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Good product photography combines clarity, consistency, accuracy, and visual direction.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, idx) => {
            const Icon = item.icon
            const isWide = idx === principles.length - 1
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
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
