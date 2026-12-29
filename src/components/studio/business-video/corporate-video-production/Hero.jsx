'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = "Corporate Video Production in Dhaka"
  const subtitle = "A corporate video explains who your company is, what it does or how it works, in a way people can watch in a few minutes. FrameCipher Studio produces company profiles, founder interviews, team introductions, training videos and internal communication videos for businesses in Dhaka and beyond. We plan the message with you first, shoot in the studio or at your office, and edit the footage into the formats your team needs."

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="corporate-video-production"
        breadcrumbLabel="Corporate Video"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Corporate Video 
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
            Credibility You Can Screen.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            A company profile is often watched by people deciding whether to trust you: buyers, investors, recruits
            and partners. Controlled studio lighting, broadcast audio and a directed interview keep the attention on
            the message instead of the production flaws around it.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before filming starts, we agree the audience, message and screen placements in writing. The shoot and the
            edit are then planned around where the film will actually run.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Message-First Brief</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Teleprompter Direction</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Acoustic Soundstage</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Multi-Ratio Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
