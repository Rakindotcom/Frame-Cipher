import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Check } from 'lucide-react'
import PosterButton from '@/components/home/PosterButton'

const productExamples = [
  'A marketplace listing may need a clean white-background main image',
  'A fashion product may need model or lifestyle photography',
  'A beauty product may need detail shots that show packaging and texture',
  'A furniture product may need scale and environmental context',
  'A technical product may need close-ups that explain important features',
  'A campaign may need creative photography designed around the brand rather than marketplace rules',
]

export default function Hero({ service }) {
  const title = service?.h1 || 'Product Photography Service in Bangladesh'

  return (
    <div className="bg-[#09090B] text-white">
      {/* Main Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#09090B] px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-24 md:pt-36">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,51,234,0.16),transparent_70%)] blur-[90px]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          {/* Canonical Single-Line Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 font-mono text-[11px] sm:text-xs text-zinc-400"
          >
            <Link href="/" className="shrink-0 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link href="/services" className="shrink-0 transition-colors hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <Link
              href="/services/content-creation"
              className="shrink-0 transition-colors hover:text-white"
            >
              Content Creation
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
            <span className="shrink-0 font-medium text-purple-600">Product Photography</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="font-heading text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{title.replace(/\s+in Bangladesh$/i, '')}</span>
                <span className="block text-purple-600">in Bangladesh.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                A product photo has to do more than look good at thumbnail size. It needs to help a buyer understand what they are actually considering before they can touch, hold, or inspect it in person.
              </p>

              <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                Framecipher provides product photography service for ecommerce brands, marketplaces, retailers, manufacturers, and product businesses in Bangladesh and international markets. We create studio, white-background, lifestyle, detail, multi-angle, and platform-ready product images planned around where and how they will be used.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PosterButton href="/contact" variant="primary" className="h-[52px]">
                  Get Free Consultation
                </PosterButton>
                <PosterButton href="/projects#graphics-work" variant="outline" className="h-[52px]">
                  View Product Photography Work
                </PosterButton>
              </div>
            </div>

            {/* Right Column: Pure Unobstructed Studio Photography Setup */}
            <figure className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src="/images/studio/studio-01-set.jpg"
                  alt="Professional Frame Cipher studio lighting and product photography production setup in Dhaka"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <figcaption className="sr-only">
                Frame Cipher in-house studio lighting and product photography setup.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Product Photography Built for Ecommerce, Marketplaces & Brand Campaigns */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                  Product Photography Built for Ecommerce, Marketplaces &amp; Brand Campaigns
                </h2>
                <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                  Online buyers use product images to assess appearance, proportions, materials, finishes, features, and real-world use. That makes photography part of the product experience.
                </p>
                <p className="mt-4 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                  A strong product image should make the product easy to understand while maintaining consistency across the full catalog — choosing the right lighting, background, angle, composition, styling, and retouching for each product instead of treating every item the same.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-7">
                  <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                    Tailored Around Each Product Category
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {productExamples.map((item) => (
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
