import {
  FileText,
  Palette,
  LayoutGrid,
  Eye,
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
    title: 'Brief & Platform Review',
    description:
      'We review your brand, target platforms, content requirements, recurring formats, references, and campaign objectives.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Content & Visual Direction',
    description:
      'We establish visual approach, hierarchy, imagery, typography, layout logic, and template requirements before production.',
  },
  {
    number: '03',
    icon: LayoutGrid,
    title: 'Design & Composition',
    description:
      'Graphics are created around the intended platform format, content purpose, brand system, mobile viewing, and display constraints.',
  },
  {
    number: '04',
    icon: Eye,
    title: 'Client Review',
    description:
      'The design batch is presented for review, and agreed feedback is incorporated into the revision stage.',
  },
  {
    number: '05',
    icon: Send,
    title: 'Final Export & Delivery',
    description:
      'Approved graphics are exported in the required formats, organized clearly, and prepared for publishing or your next campaign stage.',
  },
]

const timelines = [
  { type: 'Single graphic or small batch', duration: '2–3 business days' },
  { type: 'Carousel sequence', duration: '3–5 business days' },
  { type: 'Template system', duration: 'About 1 week' },
  { type: 'Campaign graphics', duration: 'Scoped by volume & complexity' },
  { type: 'Monthly retainer', duration: 'Agreed production schedule' },
]

const qualityChecks = [
  'Brand consistency',
  'Layout and hierarchy',
  'Platform formatting',
  'Crop and safe-zone considerations',
  'Text readability',
  'Export requirements',
  'File organization',
]

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* 5-Step Process */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Our Social Media Graphics Process
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A five-stage workflow built for platform accuracy, mobile clarity, and repeatable turnaround.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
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
                  <h3 className="mt-6 font-heading text-lg font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-zinc-300">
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
              Typical Social Media Graphics Timelines
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-zinc-200">
              Timelines may adjust when a project requires new creative direction, extensive revisions, multiple platform adaptations, or delayed client-supplied assets.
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
              Every design batch goes through a structured review before final delivery. One round of revisions is included where specified in the selected package; additional revisions or major direction changes are scoped separately.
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
              Social Media Graphics in Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              Framecipher is based in Dhaka and provides social media graphics across Bangladesh, including Bangla-English and bilingual artwork where typography, spacing, hierarchy, and readability are calibrated around the language used.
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
              Social Media Graphics for International Markets
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              International projects are handled remotely through streamlined digital briefing, design review, approval, and organized final file delivery aligned with your target market and brand system.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
