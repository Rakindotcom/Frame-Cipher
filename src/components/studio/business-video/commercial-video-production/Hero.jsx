'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = "Commercial Video Production for Brands in Dhaka"
  const subtitle = "A commercial video is made to persuade: it presents a product, service or brand to an audience and asks them to act. FrameCipher Studio produces commercials and product ads, handling the concept, shooting and post-production with one team. We engineer high-retention advertising spots built for national television broadcasting and high-budget digital paid media campaigns."

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="commercial-video-production"
        breadcrumbLabel="Commercial Video"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Commercial Video 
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
            Built for the First Three Seconds.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            A commercial for paid social, a broadcast TVC and a product spot are different jobs with different clocks.
            We plan the hooks, lengths and aspect ratios before shooting, so the same footage serves every placement
            without compromising the frame.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before production starts, we agree the offer, audience, placements and cutdown set in writing. The concept
            and the edit are then engineered around the response you need.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Hook-First Concept</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Cinema 4K Capture</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Broadcast Mastering</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Multi-Ratio Cutdowns</span>
          </div>
        </div>
      </section>
    </div>
  )
}
