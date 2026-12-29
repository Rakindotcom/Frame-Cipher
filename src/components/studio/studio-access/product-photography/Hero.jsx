'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Product Photography Studio in Dhaka'
  const subtitle =
    'FrameCipher Studio is a product photography studio in Dhaka for e-commerce sellers, brands and agencies that need catalogue-ready stills. Book a per-product catalogue set, a half-day volume bank, or a lifestyle campaign day where one team styles, shoots and retouches every image.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="product-photography"
        breadcrumbLabel="Product Photography"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Product Photography 
            </PosterButton>
            <PosterButton href="/projects#video-work" variant="outline">
              View Studio Portfolio 
            </PosterButton>
          </>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Accurate Colour. Controlled Reflection.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Online shoppers cannot touch your product, so reflections, glare and off-colour images cost real sales.
            Controlled studio lighting with reflection management and colour-accurate retouching shows customers
            exactly what they will receive.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before shooting starts, we agree the product count, angles per product, backgrounds and marketplace
            specs in writing. Styling, capture and retouching are then planned around where the images will run:
            Daraz, Shopify, Amazon or paid social.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Written Shot List</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Reflection-Controlled Lighting</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Tabletop Styling</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Retouched Marketplace Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
