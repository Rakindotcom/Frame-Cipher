'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Multi-Camera Live Streaming Services in Dhaka'
  const subtitle =
    'FrameCipher Studio plans, directs and streams live broadcasts from our ECB Chattar studio or your venue across Bangladesh. Camera switching, broadcast audio, branded graphics and bonded internet are agreed in writing before the day, so the audience sees a steady programme instead of a dropped call.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="live-streaming"
        breadcrumbLabel="Live Streaming"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Live Streaming 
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
            No Drops. No Guesswork.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Viewers forgive imperfect video but leave over bad audio and frozen frames. Most failed streams trace back
            to two gaps: a single untested internet line and unmanaged room audio. We remove both with bonded
            connectivity, a hardware switcher and an engineer mixing sound through the whole programme.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before the event we run a full tech check at the venue or in-studio, rehearse speakers and remote guests,
            and confirm platforms, graphics and recording backups in writing.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Stream Tech Check</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Bonded Internet</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Broadcast Audio</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Simulcast Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
