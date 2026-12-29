'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Studio Production Portfolio in Dhaka'
  const subtitle =
    'FrameCipher Studio shows finished work, not promises. Every portfolio piece on this page maps to a real service and a real budget band, so you can see how a similar interview, commercial, catalogue or event film could be planned for your business.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="portfolio"
        breadcrumbLabel="Portfolio"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Request a Curated Showreel 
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
            Every Reel Has a Budget Band.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Dhaka portfolios rarely disclose budgets, forcing buyers to guess whether a reel cost ৳30,000 or
            ৳3,00,000. We tag every case: starter ৳25,000 to ৳80,000, signature ৳1,00,000 to ৳3,00,000, flagship
            above ৳5,00,000, so expectations calibrate before the first call.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Ask for the band behind any reel, plus grading before-and-afters and full films in your industry
            rather than trailers alone.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Band-Tagged Cases</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Grading Before & Afters</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Industry-Matched Reels</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Private Showreel on Request</span>
          </div>
        </div>
      </section>
    </div>
  )
}
