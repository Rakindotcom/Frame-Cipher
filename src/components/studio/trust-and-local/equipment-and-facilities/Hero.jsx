'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Studio Equipment and Facilities in Dhaka'
  const subtitle =
    'Inspect the infrastructure before you book it. FrameCipher Studio runs a 6th-floor soundstage at Matikata ECB Chattar with acoustic isolation, an overhead softbox grid, 4K cinema cameras, broadcast audio, green screen and generator-backed power: verified by walkthrough, not just photos.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="equipment-and-facilities"
        breadcrumbLabel="Equipment & Facilities"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book a Verification Visit 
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
            Real Kit. Real Room. Real Power.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Ceiling height, grid load, acoustic behaviour, power conditioning and backup cannot be judged from
            photos. Our stage welcomes inspection with test recordings, so your crew arrives knowing exactly
            what the room, the kit and the power will do.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Room-only hire runs ৳2,000/hour, operated sessions ৳2,500/hour, with half-day caps at ৳12,000 and
            full-day caps at ৳22,000. Specialist operators are quoted per session.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Acoustic Isolation</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Overhead Grid</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">4K Kit + Operators</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Generator + IPS Backup</span>
          </div>
        </div>
      </section>
    </div>
  )
}
