'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Podcast Recording Studio in Dhaka'
  const subtitle =
    'FrameCipher Studio is a podcast recording studio in Dhaka for hosts, businesses and creators who need clean broadcast audio with optional 4K video. Book an audio-only session, a multi-camera video recording, or a full production where one team records, edits and packages the episode.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="podcast"
        breadcrumbLabel="Podcast Recording Studio"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book a Podcast Session 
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
            Clean Audio. Framed Video.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Listeners leave shows with uneven levels, room echo and traffic noise in the background. A controlled
            acoustic room with broadcast microphones and an engineer monitoring every channel removes these
            problems at the source, so the episode is easy to edit and easy to keep listening to.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before recording starts, we agree the format, speaker count, branding and deliverables in writing. The
            session is then run around where the episode will actually publish: Spotify, Apple Podcasts, YouTube or all three.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Written Show Brief</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Broadcast Multi-Mic Audio</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">3-Angle 4K Capture</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Edited Masters + Vertical Clips</span>
          </div>
        </div>
      </section>
    </div>
  )
}
