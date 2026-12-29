'use client'

import PosterButton from '../../../home/PosterButton'
import StudioSubPageHero from '../../common/StudioSubPageHero'

export default function Hero({ service }) {
  const title = 'Green Screen Video Production in Dhaka'
  const subtitle =
    'FrameCipher Studio runs an in-studio chroma keying wall at Matikata ECB Chattar with a pre-lit seamless green stage, real-time key preview and in-house compositing. Step in, present to teleprompter, and leave with clean keyable footage: or a finished composite on your virtual set.'

  return (
    <div className="bg-[#09090B] text-white">
      <StudioSubPageHero
        visualVariant="green-screen-video"
        breadcrumbLabel="Green Screen Studio"
        title={title}
        subtitle={subtitle}
        actions={
          <>
            <PosterButton href="#booking" variant="primary">
              Book Green Screen Studio 
            </PosterButton>
            <PosterButton href="#pricing" variant="outline">
              See Studio Rates 
            </PosterButton>
          </>
        }
      />

      {/* VALUE PROPOSITION SECTION */}
      <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Even Light. Crisp Edges. Any Background.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-xl font-normal leading-relaxed text-zinc-200">
            A bad green screen: uneven light, spill on hair and shoulders, ragged edges: costs more in rescue
            compositing than a proper stage saves. Our wall is lit by a calibrated overhead grid with zero hot spots,
            so keying is a non-event and presenters step into any digital background with edge fidelity intact.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-sm md:text-base font-medium leading-relaxed text-zinc-300">
            Watch the live key on monitors while you record, direct from the floor, and choose raw keyable footage or
            a finished composite with slides, sets and graphics composited in-house.
          </p>

          {/* PIPELINE BADGES */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 font-mono text-xs text-zinc-300">
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Wardrobe & Light Check</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">In-Studio Keying Shoot</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-white/[0.08] bg-[#121214] px-3.5 py-2 text-zinc-200">Spill-Free Composite</span>
            <span className="text-frame-accent font-bold">&rarr;</span>
            <span className="rounded-lg border border-purple-500/30 bg-purple-600/15 px-3.5 py-2 text-purple-300">Virtual-Set Master</span>
          </div>
        </div>
      </section>
    </div>
  )
}
