'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Cinematic Wedding Videography in Dhaka'
  const subtitle =
    'FrameCipher Studio films Holud, wedding and reception celebrations across Bangladesh as narrative cinema: candid observation, emotional scoring and feature-grade colour, with teaser, highlight and full ceremony edits agreed before the dates.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="wedding-videography"
        breadcrumbLabel="Wedding Videography"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Wedding Videography 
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
            Moments You Will Replay.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Traditional coverage plants a tripod at the stage and records whatever passes. Cinematic wedding films
            work like movies: narrative structure, candid observation, emotional scoring and colour timed like
            features: compressing a 6-hour function into a story the family actually replays.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            We map the schedule, priority rituals and key family members with you beforehand, so no moment is
            missed and the crew stays discreet throughout.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Story Meeting</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Candid Coverage</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Licensed Score</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Heirloom Premiere</span>
          </div>
        </div>
      </section>
    </div>
  )
}
