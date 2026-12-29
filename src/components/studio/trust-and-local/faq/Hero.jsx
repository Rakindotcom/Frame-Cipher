'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Studio FAQ: Answers Before You Book'
  const subtitle =
    'Everything about planning a shoot at FrameCipher Studio: booking and advances, kit and room specs, parking and access at ECB Chattar, review rounds and delivery. Answers are free, quotes are free and walkthroughs are free: you only pay when cameras roll.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="faq"
        breadcrumbLabel="Studio FAQ"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#faq" variant="primary">
              Browse the Answers 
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
            Know Everything Before Shoot Day.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Knowing exactly what is and is not included keeps budgets predictable and teams prepared. The
            answers below cover the questions buyers ask most, and anything unanswered gets a same-day reply
            on WhatsApp at +880 1768-146650.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Standard delivery runs 5 to 10 working days with 2 revision rounds. Sessions start from
            ৳2,000/hour with a 50% advance confirming dates and free rescheduling on 48-hour notice.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Answers Are Free</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Quotes in 48 Hours</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Walkthroughs Free</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Pay When Cameras Roll</span>
          </div>
        </div>
      </section>
    </div>
  )
}
