import {
  Camera,
  Sparkles,
  ZoomIn,
  RotateCw,
  ShoppingBag,
  Sliders,
  FolderCheck,
  Check,
} from 'lucide-react'

const services = [
  {
    icon: Camera,
    title: 'Ecommerce & White-Background Photography',
    description:
      'Clean product photography designed for ecommerce stores, catalogs, marketplaces, and product listings where the product itself remains the primary visual focus.',
    items: [
      'Studio lighting & controlled product setup',
      'Pure white-background product photography',
      'Front, side, rear, and top views where relevant',
      'Consistent framing across product variations & batches',
      'Color-conscious capture, retouching & marketplace export',
    ],
  },
  {
    icon: Sparkles,
    title: 'Lifestyle & Creative Product Photography',
    description:
      'Places the product in a realistic or creatively directed environment when customers need more context around how a product looks, feels, or fits into everyday use.',
    items: [
      'Creative concept, scene & location planning',
      'Props, environmental styling & model coordination where required',
      'Product-in-use photography & brand-aligned visual direction',
      'Campaign and social-media-ready compositions',
    ],
  },
  {
    icon: ZoomIn,
    title: 'Detail & Macro Photography',
    description:
      'Focuses on the elements buyers inspect closely when construction, materials, craftsmanship, or small functional features influence the buying decision.',
    items: [
      'Material, texture, stitching & finishing close-ups',
      'Product features, controls & packaging details',
      'Surface and finish photography & macro compositions',
      'Close-up retouching and cleanup',
    ],
  },
  {
    icon: RotateCw,
    title: 'Multi-Angle & 360° Product Photography',
    description:
      'Gives buyers enough visual information across multiple sides without relying on a single carefully selected angle.',
    items: [
      'Front, side, rear & top angles with consistent framing',
      'Product rotation sets & scale-reference photography',
      '360° image sequences where required',
      'Multiple views for ecommerce product pages',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'Apparel & Fashion Product Photography',
    description:
      "Planned around the garment's fit, material, styling, collection direction, and intended customer across studio and lifestyle settings.",
    items: [
      'Flat-lay, on-model & product-only studio shots',
      'Detail and fabric photography',
      'Front, back & side views',
      'Styled fashion photography & ecommerce catalog sets',
    ],
  },
  {
    icon: Sliders,
    title: 'Product Retouching & Color Correction',
    description:
      'Post-production turns captured images into consistent, usable final assets — improving presentation without misrepresenting the actual product.',
    items: [
      'Exposure, color correction & background cleanup',
      'Dust, minor artifact & edge cleanup',
      'Natural shadow and reflection treatment where appropriate',
      'Consistent editing, crop & aspect-ratio preparation',
    ],
  },
  {
    icon: FolderCheck,
    title: 'Marketplace-Ready Formatting & Delivery',
    description:
      'Final assets prepared against the exact platform requirements applicable to your project before publishing.',
    items: [
      'Platform-specific cropping, sizing & ecommerce exports',
      'Marketplace image preparation & social-media crops',
      'Organized file naming & product-by-product folder structure',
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
            Product Photography Services
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Studio, white-background, lifestyle, macro, multi-angle, fashion, retouching, and marketplace-ready delivery built under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon
            const isLastFull = idx === services.length - 1
            return (
              <article
                key={service.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent ${
                  isLastFull ? 'md:col-span-2 lg:col-span-3' : ''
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
                  {service.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
                  {service.description}
                </p>
                <ul
                  className={`mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 ${
                    isLastFull ? 'grid sm:grid-cols-3 sm:gap-x-6 sm:space-y-0' : ''
                  }`}
                >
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
