import { FileText, CheckCircle2, MousePointerClick, ShieldCheck, Layers, Cpu } from 'lucide-react'

const copyStrategies = [
  {
    title: 'Headline & Value Proposition',
    icon: FileText,
    desc: 'The opening section should make the offer, audience, and primary benefit clear without forcing visitors to search for the point.',
  },
  {
    title: 'Benefit-Focused Messaging',
    icon: CheckCircle2,
    desc: 'We organize product or service information around the outcomes and benefits that matter most to the campaign audience.',
  },
  {
    title: 'CTA Messaging',
    icon: MousePointerClick,
    desc: 'The primary call to action should tell visitors exactly what happens when they click, submit, book, purchase, or register.',
  },
  {
    title: 'Trust & Objection Handling',
    icon: ShieldCheck,
    desc: 'Relevant testimonials, reviews, guarantees, case studies, FAQs, credentials, or other trust signals can be placed where they help address hesitation.',
  },
  {
    title: 'Message Match',
    icon: Layers,
    desc: 'The language on the landing page should match the campaign, advertisement, search intent, email, or social content that brought the visitor there.',
  },
]

export default function CopyStrategy() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Landing Page Copy &amp; Message Strategy.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
            A landing page can have excellent design and still fail when visitors do not understand the offer quickly. We structure the message around what the audience needs to know before taking action.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {copyStrategies.map((copy, index) => {
            const Icon = copy.icon
            return (
              <div
                key={copy.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                    {copy.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {copy.desc}
                  </p>
                </div>
              </div>
            )
          })}

          {/* 6th Slot: Behavioral Testing & Copy Refinement */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div>
              <div className="flex items-center justify-between">
                <Cpu
                  className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  06
                </span>
              </div>

              <h3 className="mt-5 font-heading text-lg md:text-xl font-semibold tracking-tight text-white">
                Iterative Message Testing
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                Continuous headline, offer formulation, and button copy testing based on real clickthrough analytics and audience response telemetry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
