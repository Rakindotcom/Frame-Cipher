import { ShieldCheck, Check } from 'lucide-react'

const commitments = [
  'Choosing the appropriate animation format',
  'Agreeing on the creative direction before full production',
  'Using storyboards and style frames to reduce avoidable production changes',
  'Keeping animation aligned with the approved visual direction',
  'Communicating scope and revisions clearly',
  'Delivering agreed formats and assets',
  'Flagging production issues before they become expensive changes',
]

export default function Commitment() {
  return (
    <section
      id="commitment"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-10 md:p-12 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <ShieldCheck className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="mt-5 font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
                What We Commit To
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
                We do not promise a specific conversion, engagement, or campaign result from an animation alone. Distribution, media placement, audience, offer, landing page, and other factors influence those outcomes.
              </p>
              <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
                What we can control is the production process. The exact number of revisions, source files, voice-over requirements, licensing, and additional versions are defined in the project scope.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/[0.08] bg-[#18181B] p-6 sm:p-8">
                <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                  Our Production Commitments
                </h3>
                <ul className="mt-5 space-y-3">
                  {commitments.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
