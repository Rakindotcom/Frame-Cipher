import {
  FileText,
  ListTree,
  Palette,
  Sliders,
  Printer,
  Send,
  ClipboardCheck,
  MapPin,
  Globe,
  Check,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Brief & Brand Review',
    description:
      'We review project objectives, target audience, required formats, existing brand guidelines, logo and brand assets, approved content, images, references, technical specifications, and deadline.',
  },
  {
    number: '02',
    icon: ListTree,
    title: 'Content & Information Structure',
    description:
      'We review the supplied content and determine what needs primary attention, what supports the main message, and what can be grouped visually — establishing section structure for longer documents.',
  },
  {
    number: '03',
    icon: Palette,
    title: 'Concept & Visual Direction',
    description:
      'We develop typography direction, layout approach, color application, image treatment, iconography, data visualization style, and cover direction before scaling across the full project.',
  },
  {
    number: '04',
    icon: Sliders,
    title: 'Design & Refinement',
    description:
      'Once approved, we develop the complete design — keeping multi-page documents consistent and adapting multi-format sets cleanly rather than stretching one layout.',
  },
  {
    number: '05',
    icon: Printer,
    title: 'Production Preparation',
    description:
      'For print, we prepare dimensions, bleed, CMYK color setup, resolution, and printer specs. For digital, we prepare required pixel sizes, RGB setup, and optimized exports.',
  },
  {
    number: '06',
    icon: Send,
    title: 'Review & Final Handover',
    description:
      'After the agreed revision stage, we deliver print-ready files, digital exports, editable files, presentation files, packaging artwork, or reusable templates as scoped.',
  },
]

const clientInputs = [
  'Approved content & copy',
  'Logo and brand assets',
  'Brand guidelines, if available',
  'Required dimensions or specifications',
  'Reference examples, if available',
  'Intended use & required formats',
  'Target deadline',
  'Printer or manufacturer specifications for print projects',
]

const timelines = [
  { type: 'Single Design Piece', duration: '3–5 business days' },
  { type: 'Pitch Deck / Presentation', duration: '1–2 weeks' },
  { type: 'Company Profile', duration: '1–2 weeks' },
  { type: 'Print Collateral Package', duration: '1–2 weeks' },
  { type: 'Packaging / Label Project', duration: '1–3 weeks' },
  { type: 'Catalogue / Larger Publication', duration: '2–4+ weeks' },
  { type: 'Ongoing Design Retainer', duration: 'Monthly delivery' },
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
              Our Graphic Design Process
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
              A six-stage production workflow built for hierarchy, brand consistency, and clean print/digital handover.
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

          {/* What We Need From You */}
          <div className="mt-10 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
            <ClipboardCheck className="h-7 w-7 text-purple-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="mt-5 font-heading text-2xl font-medium tracking-tight text-white">
              What We Need From You
            </h3>
            <p className="mt-2.5 max-w-3xl text-sm font-normal leading-relaxed text-zinc-300">
              To keep production efficient, we normally need the items below. If some information is missing, we identify the requirements during the briefing stage.
            </p>
            <ul className="mt-6 grid gap-3 border-t border-white/[0.06] pt-5 sm:grid-cols-2 lg:grid-cols-4">
              {clientInputs.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Typical Graphic Design Timelines */}
        <div>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl">
              Typical Graphic Design Timelines
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200">
              Timelines begin after the project scope, required content, brand assets, and technical specifications are confirmed. Larger or technically complex projects may require additional production time.
            </p>
          </div>

          <div className="mt-10 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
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
              Graphic Design in Bangladesh
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              We support businesses in Bangladesh with graphic design for sales, marketing, corporate communication, presentations, packaging, print production, and digital campaigns. Projects can be prepared for local audiences and bilingual communication when the required content and appropriate typography are supplied.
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
              Graphic Design for International Businesses
            </h3>
            <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300 md:text-base">
              We also support businesses serving international audiences. Projects follow supplied brand guidelines, international visual systems, digital specifications, and print-production requirements through a complete remote workflow from briefing to final delivery.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
