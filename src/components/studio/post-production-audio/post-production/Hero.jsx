'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Video Post-Production Services in Dhaka'
  const subtitle =
    'FrameCipher Studio finishes video shot at our studio or sent in from elsewhere. Bring your footage on an SSD or by cloud drive and one in-house team handles story assembly, colour grading, dialogue cleanup, sound design and platform masters, so externally shot material still leaves as one coherent film.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="post-production"
        breadcrumbLabel="Post-Production"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Post-Production 
            </PosterButton>
            <PosterButton href="#pricing" variant="outline">
              See Finishing Rates 
            </PosterButton>
          </>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Externally Shot. Studio Finished.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Uneven colour, inconsistent volume and shapeless pacing are what make footage look amateur: whatever
            camera shot it. Our finishing suite conforms your material, balances every shot against the next, and
            restores dialogue recorded in noisy rooms, so the final export looks deliberate on YouTube, Meta and broadcast.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Send drives or cloud links with your brief and deadline. We verify every file on intake, cut proxies for
            fast review, and return broadcast-safe masters with subtitles and aspect-ratio versions included.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">SSD & Cloud Handoff</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Story Assembly</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Grade & Sound Finish</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Multi-Ratio Masters</span>
          </div>
        </div>
      </section>
    </div>
  )
}
