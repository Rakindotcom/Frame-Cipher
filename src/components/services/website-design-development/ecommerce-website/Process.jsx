import { MessagesSquare, Compass, Code2, CheckCircle2, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessagesSquare,
    title: 'Initial Consultation',
    description: 'We review your current store (if any), your catalog size, and where sales are currently getting lost.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Strategy & Architecture Planning',
    description: 'We map your store structure around your actual buyer journey and define the scope before development starts.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Design & Development',
    description: 'Product and UI/UX design come first, with review checkpoints, followed by build and payment gateway integration.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Quality Check & Testing',
    description: 'Speed, mobile responsiveness, checkout functionality, and cross-browser testing before anything goes live.',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Launch & Handoff',
    description: 'We go live, confirm payment processing and order flow are working correctly, and walk you through next-step guidance.',
  },
]

export default function Process() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Our E-commerce Website Development Process.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            We test product browsing, cart behavior, checkout, payment status, shipping calculations, forms, mobile responsiveness, and relevant integrations before launch.
          </p>
        </div>

        {/* Nuxt Modality B: 5-Step Process Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                {/* Process Numeral Watermark */}
                <span
                  className="pointer-events-none absolute -right-2 -bottom-4 font-heading text-7xl font-bold leading-none tracking-tighter text-white/[0.03] select-none transition-colors duration-200 group-hover:text-white/[0.06]"
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
