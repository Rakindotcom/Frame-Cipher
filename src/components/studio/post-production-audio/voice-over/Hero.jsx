'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Voice Over Recording in Dhaka'
  const subtitle =
    'FrameCipher Studio records Bangla and English voice over in an acoustically isolated booth at Matikata ECB Chattar. Directed sessions with a talent roster, broadcast processing and timed-to-picture delivery: for commercials, explainers, corporate films, documentaries and courses.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="voice-over"
        breadcrumbLabel="Voice Over Studio"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Voice Over Studio 
            </PosterButton>
            <PosterButton href="#pricing" variant="outline">
              See VO Rates 
            </PosterButton>
          </>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Booth-Quiet. Director-Led. On Picture.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            A voice session goes faster when the script is final, the tone is agreed and pronunciations are settled
            before you arrive. Our isolated vocal booth removes horns, fans and room echo at the source, so the
            recording needs processing, not rescue.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Direct in person from our lounge or live over Zoom. You leave with de-breathed, levelled 24-bit masters: or a finished video track with the narration already synced to picture.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Script & Casting</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Acoustic Booth Session</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Master & Sync</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Broadcast WAV</span>
          </div>
        </div>
      </section>
    </div>
  )
}
