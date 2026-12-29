'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Video Editing Services in Dhaka'
  const subtitle =
    'FrameCipher Studio edits video for YouTube, social media, corporate use, podcasts and events, from footage we record or footage you send on SSD or cloud drive. Pacing, narrative flow and retention hooks are cut for the platform the video will run on, then finished with grade, sound and subtitles in-house.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="video-editing"
        breadcrumbLabel="Video Editing"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Video Editing 
            </PosterButton>
            <PosterButton href="#pricing" variant="outline">
              See Editing Rates 
            </PosterButton>
          </>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Send Files. Receive Finished Video.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Whether it is a two-hour podcast or multi-angle commercial footage, our editors remove the fluff, sync
            cameras and audio, place B-roll and build a tight narrative that holds retention from the first frame: without you re-shooting a second.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Hand off drives in person at ECB Chattar or upload to Drive or Dropbox. We verify every clip on intake,
            cut proxies for fast review, and return platform-ready masters with captions and cutdowns included.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">SSD & Cloud Handoff</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Retention Assembly</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Grade & Captions</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Multi-Ratio Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
