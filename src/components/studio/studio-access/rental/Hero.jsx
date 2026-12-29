'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Studio Space Rental in Dhaka'
  const subtitle =
    'FrameCipher Studio is a rentable soundstage at Matikata ECB Chattar for teams that bring their own crew. Book room-only hire with your own gear, an operated session with our camera and operator, or a half-day or full-day lockout where one team keeps the stage ready.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="rental"
        breadcrumbLabel="Studio Rental"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Studio Rental 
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
            Quiet Room. Ready Light. Stable Power.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Finding a quiet Dhaka stage with an overhead lighting grid, real acoustic isolation and power that
            survives load-shedding is difficult. Floor trip hazards and sudden blackouts waste expensive crew
            hours. Our facility keeps the infrastructure ready before your team walks in.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before booking, we agree the date, hours, backdrop, power needs and crew support in writing. The stage
            is then rigged and tested around your call time, so shooting starts on arrival.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Written Booking Brief</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Pre-Rigged Backdrop</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Acoustic Soundstage</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">On-Site Assistant</span>
          </div>
        </div>
      </section>
    </div>
  )
}
