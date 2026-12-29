import {
  FileText,
  ListChecks,
  Lightbulb,
  Camera,
  Sliders,
  Send,
  ShieldCheck,
  MapPin,
  Globe,
  Check,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Product & Platform Brief',
    description:
      'We start by understanding the products, quantity, intended platforms, target audience, visual direction, and business use of the images.',
  },
  {
    number: '02',
    icon: ListChecks,
    title: 'Shot List & Creative Direction',
    description:
      'We determine which products need hero, detail, lifestyle, scale, or multi-angle photography — preventing unnecessary shots while covering key buyer questions.',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Studio or Location Setup',
    description:
      'We prepare lighting, backgrounds, equipment, props, styling, models, or location requirements based on the approved shoot plan.',
  },
  {
    number: '04',
    icon: Camera,
    title: 'Photography',
    description:
      'Products are photographed according to the agreed shot list, maintaining consistent framing, lighting, camera position, and styling across the product set.',
  },
  {
    number: '05',
    icon: Sliders,
    title: 'Retouching & Quality Control',
    description:
      'Selected images move through color correction, cleanup, retouching, cropping, and final quality checks across the full set.',
  },
  {
    number: '06',
    icon: Send,
    title: 'Client Review & Final Delivery',
    description:
      'You review the agreed image set before final delivery. Approved images are exported, organized, and delivered in the agreed platform formats.',
  },
]

const timelines = [
  { type: 'Small studio shoot', duration: '2–5 business days' },
  { type: 'Standard product batch', duration: '4–7 business days' },
  { type: 'Lifestyle photography', duration: '1–2 weeks' },
  { type: 'Larger catalog shoot', duration: '1–3+ weeks' },
  { type: 'Complex campaign production', duration: 'Scoped individually' },
]

const qualityChecks = [
  'Focus and image quality',
  'Lighting consistency',
  'Color treatment',
  'Framing and cropping',
  'Background quality',
  'Retouching consistency',
  'Platform formatting',
  'File organization',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 6-Step Process */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Our Product Photography Process
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A six-stage production workflow ensuring catalog consistency, accurate representation, and platform-ready delivery.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Timelines + Quality Review */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Typical Product Photography Timelines
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-200">
              For larger catalogs, production can be scheduled in batches so approved images are delivered progressively where needed.
            </p>

            <div className="mt-8 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-[#18181B]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                      <th className="px-6 py-4 font-medium">Project Type</th>
                      <th className="px-6 py-4 font-medium">Typical Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm text-zinc-300">
                    {timelines.map((row) => (
                      <tr key={row.type} className="transition-colors duration-200 hover:bg-white/[0.02]">
                        <td className="px-6 py-4 font-heading font-medium text-white">{row.type}</td>
                        <td className="px-6 py-4 font-mono text-xs tabular-nums text-zinc-200">
                          {row.duration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 lg:col-span-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <ShieldCheck className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Quality Review &amp; Revisions
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
              Every project goes through a structured quality review before final delivery. One reasonable round of post-production revisions is included where specified; reshoots or new concepts require separate scope. We commit to delivering the agreed photography scope to defined quality standards.
            </p>
            <ul className="mt-6 grid gap-2.5 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
              {qualityChecks.map((check) => (
                <li key={check} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Bangladesh & International Markets */}
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <MapPin
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">01</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Product Photography in Dhaka &amp; Across Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Framecipher is based in Dhaka and provides product photography for businesses across Bangladesh — planned around local ecommerce, Daraz, retail, and social commerce requirements.
            </p>
          </article>

          <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <div className="flex items-center justify-between">
              <Globe
                className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500">02</span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-medium tracking-tight text-white">
              Product Photography for International Clients
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              We support international clients in the United States, United Kingdom, Australia, and Canada, subject to product shipping, studio requirements, and production logistics — working from an approved creative brief, reference images, brand guidelines, and platform requirements.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
