'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'How Studio and Production Pricing Works'
  const subtitle =
    'Studio and production costs depend on scope, so we quote from each project instead of publishing a single fixed rate. Every quote itemises your studio hours, crew roles, equipment and post-production deliverables in writing within 48 hours: before any payment is accepted.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="pricing"
        breadcrumbLabel="Pricing & Rates"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Request an Itemised Quote 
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
            Pay for Your Scope. Nothing Else.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            Fixed packages force you to pay for services you do not need: or quietly cut crew and editing you do.
            Quoting strictly from scope means you invest only in the personnel, equipment and finishing your
            asset demands, with every line visible before you commit.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Hourly hire starts at ৳2,000, sessions from ৳7,500, signature productions run ৳45,000 to ৳1,85,000,
            and flagship campaigns are scoped past ৳5,00,000. A 50% advance confirms dates; the balance is due on
            final sign-off with VAT-compliant invoices.
          </p>

          {/* PROCESS CONTROLS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">48-Hour Written Quotes</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">50% Advance Confirms</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Balance on Sign-Off</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">VAT Invoices Always</span>
          </div>
        </div>
      </section>
    </div>
  )
}
