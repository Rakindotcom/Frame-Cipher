'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = service?.h1 || 'Promotional Video Production in Dhaka'
  const subtitle =
    service?.tagline ||
    'A promotional video tells people about a product, service, launch or campaign and gives them a reason to respond. FrameCipher Studio plans, shoots and edits promotional videos built for measurable conversion.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="promotional-video-production"
        breadcrumbLabel="Promotional Video Production"
        title={title}
        subtitle={subtitle}
        actions={
          <PosterButton href="#booking" variant="primary">
            Get a Free Promotional Video Consultation
          </PosterButton>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Promotional Videos Built for Clear Response
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            A promotional video tells people about a product, service, launch or campaign and gives them a clear reason to respond. Before we shoot, we agree on one main goal: brand awareness, high-intent leads, flash sales, or product announcements.
          </p>

          {/* BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Hook-Led Scripting</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Dynamic Studio Lighting</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Kinetic Motion Graphics</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Multi-Ratio Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
