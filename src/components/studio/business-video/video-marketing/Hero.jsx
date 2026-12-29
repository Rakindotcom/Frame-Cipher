'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = "Video Marketing Services for Businesses in Dhaka"
  const subtitle = "Video marketing means using video at each stage of how customers find, evaluate and choose a business. FrameCipher Studio helps with the production side: planning content, recording it in the studio and editing it into formats you can publish across your channels. We connect creative studio filming directly into your full-funnel customer journey."

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="video-marketing"
        breadcrumbLabel="Video Marketing"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Video Marketing 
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
            One Shoot, a Full Funnel of Assets.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            A beautiful video means little if it never reaches the right audience or triggers action. When shooting and
            editing are planned together, one session produces a main video plus shorter pieces: which makes regular
            publishing practical for small teams.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Before production starts, we map your funnel stages, search queries and placements in writing. Every asset
            is then scripted, shot and cut for the stage it must move.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Funnel Roadmap</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Studio Capture</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Hook Variants</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Platform-Native Exports</span>
          </div>
        </div>
      </section>
    </div>
  )
}
