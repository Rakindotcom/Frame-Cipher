import Link from 'next/link'
import {
  Presentation,
  Building2,
  BookOpen,
  Printer,
  Package,
  Megaphone,
  Briefcase,
  Users,
  BarChart3,
  Check,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: Presentation,
    title: 'Presentation & Pitch Deck Design',
    description:
      'Structured slide systems for investor pitch decks, sales presentations, corporate decks, proposals, and conferences — plus reusable slide templates for recurring needs. The client supplies or approves business information and claims; we structure it visually.',
    items: [
      'Investor, startup, sales & corporate pitch decks',
      'Proposal, partnership, product & conference presentations',
      'Problem/solution, market, business model, case study & team slides',
      'Reusable slide layouts and templates',
    ],
  },
  {
    icon: Building2,
    title: 'Company Profile Design',
    description:
      'Important documents for sales conversations, partnerships, procurement, investors, and corporate communication with consistent page structures, typography, imagery, and supporting graphics.',
    items: [
      'Company introduction, mission, vision & capabilities',
      'Products, services, industries served & team overview',
      'Facilities, certifications, major projects & case studies',
      'Consistent multi-page publication structure',
    ],
  },
  {
    icon: BookOpen,
    title: 'Brochure, Catalogue & Corporate Publication Design',
    description:
      'Structured multi-page layouts for product and service brochures, catalogues, annual reports, lookbooks, product guides, and whitepapers with consistent navigation systems.',
    items: [
      'Product & service brochures, catalogues & lookbooks',
      'Annual reports, corporate reports & whitepapers',
      'Consistent product specs, tables, charts, pricing & page numbering',
      'Easy-to-navigate multi-page editorial grids',
    ],
  },
  {
    icon: Printer,
    title: 'Print Collateral & Business Materials',
    description:
      'Practical materials for marketing, sales, events, and day-to-day operations — each adapted in hierarchy, layout, dimensions, and file preparation to its real viewing environment.',
    items: [
      'Business cards, letterheads, envelopes & corporate stationery',
      'Flyers, leaflets, one-pagers, posters & sales handouts',
      'Product sheets, service sheets, certificates & invitations',
      'Event materials & roll-up banners',
    ],
  },
  {
    icon: Package,
    title: 'Packaging & Label Design',
    description:
      'Packaging designed around supplied printer dielines and real production specs — bleed, trim, safe zones, fold/cut lines, barcode placement, and consistent multi-SKU label systems.',
    items: [
      'Product boxes, labels, pouches, bottles, jars & sleeves',
      'Food, cosmetic, retail & promotional packaging',
      'Exact dieline, bleed, trim, fold & barcode compliance',
      'Consistent multi-SKU packaging variant systems',
    ],
  },
  {
    icon: Megaphone,
    title: 'Digital Ad & Marketing Creative Design',
    description:
      'Core campaign visual directions adapted cleanly across display ads, promotional banners, website banners, retargeting variations, and landing-page visual assets.',
    items: [
      'Display ad creatives & retargeting ad variations',
      'Website & promotional banners and campaign key visuals',
      'Product & service advertisements',
      'Landing-page visual assets & campaign adaptation sets',
    ],
    cta: 'Explore Paid Advertising Services',
    href: '/services/paid-advertising',
  },
  {
    icon: Briefcase,
    title: 'Sales & Business Communication Design',
    description:
      'Clear hierarchy and easy scanning for sales materials that help prospects understand an offer, compare options, or evaluate a product or service.',
    items: [
      'Sales sheets & product/service comparison sheets',
      'Proposal designs & capability documents',
      'Product information & partnership documents',
    ],
  },
  {
    icon: Users,
    title: 'Internal Communication & Training Materials',
    description:
      'Brand-consistent internal assets so employee communication and training materials match your customer-facing identity.',
    items: [
      'Training presentations, workshop materials & handouts',
      'Internal guides, process documents & operational sheets',
      'Employee materials & internal announcements',
    ],
  },
  {
    icon: BarChart3,
    title: 'Infographic & Data Visualization Design',
    description:
      'Information-first visual hierarchy that turns complex processes, comparisons, timelines, and statistics into reusable visual assets for presentations, brochures, reports, and websites.',
    items: [
      'Business infographics, process & step-by-step diagrams',
      'Comparison, timeline & statistical graphics',
      'Product diagrams, educational visuals & icon systems',
    ],
  },
]

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            What Our Graphic Design Services Include
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            We provide graphic design for individual assets, multi-page documents, coordinated design systems, and recurring business requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-medium tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {service.items.map((item) => (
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

                {service.cta && service.href && (
                  <div className="mt-6 pt-2">
                    <Link
                      href={service.href}
                      className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/[0.14] bg-white/[0.03] px-5 text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
