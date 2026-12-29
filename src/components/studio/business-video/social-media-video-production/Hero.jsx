'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = "Social Media Video Production in Dhaka"
  const subtitle = "Social media video needs to be planned for the platform, not trimmed afterwards. FrameCipher Studio produces short-form and vertical video for Facebook, Instagram, TikTok and YouTube, from planning and shooting to captions and export. We help creators and brands batch-record 10 to 30 high-retention clips in single studio sessions."

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="social-media-video-production"
        breadcrumbLabel="Social Media Video"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Social Media Video 
            </PosterButton>
            <PosterButton href="/projects#short-video-work" variant="outline">
              View Short-Form Portfolio 
            </PosterButton>
          </>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            A Month of Posts in One Studio Day.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Vertical, square and horizontal videos need different framing. Composing natively for vertical 9:16 keeps
            subjects, kinetic captions and graphics clear of platform buttons, and batch-recording 10 to 20 clips in
            one session cuts the per-clip cost nearly in half.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before recording starts, we review your hooks and scripts in writing. The session, the edit and the posting
            calendar are then planned around the platforms you publish on.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Hook Review</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Vertical 4K Capture</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Kinetic Captions</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">9:16 Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
