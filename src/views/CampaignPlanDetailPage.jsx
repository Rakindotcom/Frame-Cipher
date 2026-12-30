import Link from 'next/link'
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Layers,
  MessageSquare,
  ShieldCheck,
  X,
} from 'lucide-react'
import PosterButton from '../components/home/PosterButton'
import { STRATEGY_PLANS } from '../data/strategyPlans'

function SectionTitle({ number, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-baseline gap-3">
        <span className="font-sans text-xs font-semibold text-purple-600 tabular-nums">/{number}</span>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-tight tracking-tight text-white">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default function CampaignPlanDetailPage({ plan }) {
  const currentIndex = STRATEGY_PLANS.findIndex((p) => p.slug === plan.slug)
  const nextPlan =
    currentIndex >= 0 && currentIndex < STRATEGY_PLANS.length - 1
      ? STRATEGY_PLANS[currentIndex + 1]
      : STRATEGY_PLANS[0]

  const jumpLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'competitors', label: 'Competitors' },
    { id: 'pillars', label: 'Pillars & Formats' },
    ...(plan.campaignStructure ? [{ id: 'structure', label: 'Budget & KPIs' }] : []),
    ...(plan.angles ? [{ id: 'angles', label: 'Angles' }] : []),
    { id: 'creatives', label: 'Creatives & Copy' },
    ...(plan.calendar ? [{ id: 'calendar', label: 'Calendar' }] : []),
    ...(plan.referenceLibraryIds ? [{ id: 'references', label: 'Library IDs' }] : []),
    ...(plan.copyThisAvoidThat ? [{ id: 'teardown', label: 'Copy / Avoid' }] : []),
    { id: 'checklist', label: 'Launch Checklist' },
  ]

  return (
    <main className="min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden [overflow-anchor:none]">
      {/* 1. ATMOSPHERIC HERO */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-14 px-4 sm:px-6 md:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.16),transparent_70%)] blur-[90px] -z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl">
          {/* Single-line SEO Breadcrumb + Back link */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap py-1 font-sans text-xs text-zinc-400 scrollbar-none"
            >
              <Link href="/" className="shrink-0 transition-colors duration-200 hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <Link
                href="/projects#paid-ads-work"
                className="shrink-0 transition-colors duration-200 hover:text-white"
              >
                Work
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <Link
                href="/services/paid-advertising/meta-ads"
                className="shrink-0 transition-colors duration-200 hover:text-white"
              >
                Meta Ads
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <span className="shrink-0 font-medium text-purple-600">{plan.client}</span>
            </nav>

            <Link
              href="/projects#paid-ads-work"
              className="group inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] px-4 font-sans text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600/50 hover:bg-white/[0.08]"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true">
                &larr;
              </span>
              <span>All Paid Ads</span>
            </Link>
          </div>

          <div className="max-w-4xl space-y-5">
            <p className="font-sans text-xs font-medium text-zinc-400">
              {plan.industry} &middot; {plan.docPages}-Page Blueprint &middot; {plan.date}
            </p>

            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.02] tracking-tight text-white">
              <span className="block">{plan.client}</span>
              <span className="block text-purple-600">{plan.title}</span>
            </h1>

            <p className="max-w-3xl font-sans text-base sm:text-lg leading-relaxed text-zinc-300">
              {plan.subtitle}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <PosterButton href="/contact">Book a Strategy Call</PosterButton>
              <PosterButton href="/services/paid-advertising/meta-ads" variant="outline">
                Meta Ads Service
              </PosterButton>
            </div>
          </div>

          {/* Open hairline highlights strip */}
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 lg:grid-cols-4">
            {plan.highlights.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="font-sans text-xs text-zinc-500">{item.label}</dt>
                <dd className="mt-1.5 font-heading text-xl sm:text-2xl font-medium tracking-tight text-white tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* STICKY QUICK-JUMP NAVIGATION BAR */}
      <nav
        aria-label="Blueprint sections"
        className="sticky top-[72px] z-30 border-b border-white/[0.08] bg-[#09090B]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto whitespace-nowrap px-4 py-3 scrollbar-none md:px-8">
          {jumpLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="inline-flex min-h-[34px] shrink-0 items-center rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 font-sans text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-purple-600/50 hover:bg-purple-600/15 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. EXECUTIVE OVERVIEW & DOSSIER */}
      <section id="overview" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left (7 cols): Positioning & Key Summary */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="font-sans text-xs font-semibold text-purple-600">
                  Core Positioning Line
                </p>
                <blockquote className="border-l-2 border-purple-600 pl-5 font-heading text-xl sm:text-2xl md:text-3xl font-medium leading-snug tracking-tight text-white">
                  {plan.coreLine}
                </blockquote>
                <p className="pl-5 font-sans text-sm sm:text-base leading-relaxed text-zinc-400">
                  {plan.coreLineEn}
                </p>
              </div>

              <ul className="space-y-3 border-t border-white/[0.08] pt-6">
                {plan.summaryBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="grid grid-cols-[auto_1fr] gap-3 font-sans text-sm sm:text-[15px] leading-relaxed text-zinc-300"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-4 py-3.5 font-sans text-xs sm:text-sm text-amber-100/90">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong className="font-semibold text-amber-300">Pre-Launch Plan:</strong>{' '}
                  Strategy, research, and ad copy prepared before launch ({plan.date}). No live
                  ROAS or post-launch results are claimed; open items remain marked{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5 font-sans text-xs font-semibold text-amber-300">
                    [CONFIRM]
                  </code>
                  .
                </p>
              </div>
            </div>

            {/* Right (5 cols): Clean Executive Dossier */}
            <aside className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  Executive Dossier
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-400">
                  {plan.summary}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-y border-white/[0.08] py-5">
                <div>
                  <dt className="font-sans text-[11px] text-zinc-500">Client</dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-white">{plan.client}</dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] text-zinc-500">Industry</dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-white">{plan.industry}</dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] text-zinc-500">Prepared</dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-white">{plan.date}</dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] text-zinc-500">Deck Length</dt>
                  <dd className="mt-1 font-sans text-sm font-medium text-white tabular-nums">
                    {plan.docPages} pages
                  </dd>
                </div>
              </dl>

              <div className="space-y-2.5">
                <p className="font-sans text-xs font-semibold text-zinc-400">Trust Points</p>
                {plan.trustPoints.map((tp) => (
                  <div
                    key={tp}
                    className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-zinc-300"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                    <span>{tp}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS / SKU BENCHMARK */}
      <section id="pricing" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl space-y-8">
          <SectionTitle number="01" title={plan.productsTitle} />

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[540px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                <tr>
                  <th className="px-6 py-3.5">Product / Seller</th>
                  <th className="px-6 py-3.5">Price</th>
                  <th className="px-6 py-3.5">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.products.map((p) => (
                  <tr key={p.name} className="transition-colors duration-200 hover:bg-white/[0.02]">
                    <td className="px-6 py-3.5 font-medium text-white">{p.name}</td>
                    <td className="whitespace-nowrap px-6 py-3.5 font-medium tabular-nums text-white">
                      {p.price}
                    </td>
                    <td className="px-6 py-3.5 text-zinc-400">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {plan.productsFootnote && (
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-zinc-400">
              {plan.productsFootnote}
            </p>
          )}
        </div>
      </section>

      {/* 4. COMPETITOR RESEARCH */}
      <section id="competitors" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <SectionTitle
            number="02"
            title="Competitor Research & Winning Patterns"
            subtitle="Directly audited from public Meta Ads Library listings in Bangladesh."
          />

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[660px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                <tr>
                  <th className="px-6 py-3.5">Page</th>
                  <th className="px-6 py-3.5">Followers</th>
                  <th className="px-6 py-3.5">Active Ads</th>
                  <th className="px-6 py-3.5">Pattern</th>
                  <th className="px-6 py-3.5">CTA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.competitors.map((c) => (
                  <tr key={c.page} className="transition-colors duration-200 hover:bg-white/[0.02]">
                    <td className="px-6 py-3.5 font-medium text-white">{c.page}</td>
                    <td className="whitespace-nowrap px-6 py-3.5 tabular-nums text-zinc-400">
                      {c.followers}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 font-medium tabular-nums text-white">
                      {c.ads}
                    </td>
                    <td className="px-6 py-3.5 text-zinc-300">{c.pattern}</td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-xs text-zinc-400">{c.cta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {plan.standoutAds.map((ad, idx) => (
              <article
                key={ad.ad}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-xs font-semibold text-purple-600">
                    {ad.page}
                  </span>
                  <span className="font-sans text-xs text-zinc-500 tabular-nums">
                    0{idx + 1} · {ad.since}
                  </span>
                </div>
                <h3 className="mt-2.5 font-heading text-lg font-medium tracking-tight text-white">
                  {ad.ad}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-400">
                  {ad.lesson}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {plan.patterns.map((p, idx) => (
              <div key={p.title} className="space-y-1.5">
                <span className="font-sans text-xs font-semibold text-purple-600 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading text-base font-medium tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-zinc-400">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PILLARS, 5-BEAT STRUCTURE & FORMATS */}
      <section id="pillars" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <SectionTitle number="03" title="Content Pillars, Formats & 5-Beat Structure" />

          {/* Visual Content Pillar Bars */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-5">
            <h3 className="font-heading text-lg font-medium text-white">Content Pillar Mix</h3>
            <div className="space-y-4">
              {plan.pillars.map((pillar) => (
                <div key={pillar.name} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans text-sm font-medium text-white">
                      {pillar.name}{' '}
                      <span className="font-normal text-zinc-500">— {pillar.job}</span>
                    </span>
                    <span className="font-sans text-xs font-semibold text-purple-600 tabular-nums">
                      {pillar.share}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-purple-600"
                      style={{ width: pillar.share }}
                    />
                  </div>
                  <p className="font-sans text-xs text-zinc-500">Example: {pillar.example}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Beat Connected Timeline */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-medium text-white">
              Every Video Follows Five Beats
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {plan.fiveBeats.map((b, idx) => (
                <div
                  key={b.time}
                  className="rounded-xl border border-white/[0.08] bg-[#121214] p-4 sm:p-5"
                >
                  <p className="font-sans text-[11px] font-semibold text-purple-600 tabular-nums">
                    0{idx + 1} · {b.time}
                  </p>
                  <h4 className="mt-2 font-heading text-sm font-medium text-white">{b.beat}</h4>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-zinc-400">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[620px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                <tr>
                  <th className="px-6 py-3.5">Format</th>
                  <th className="px-6 py-3.5">Spec</th>
                  <th className="px-6 py-3.5">Best For</th>
                  <th className="px-6 py-3.5">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.formats.map((f) => (
                  <tr key={f.format} className="transition-colors duration-200 hover:bg-white/[0.02]">
                    <td className="px-6 py-3.5 font-medium text-white">{f.format}</td>
                    <td className="px-6 py-3.5 text-zinc-300">{f.spec}</td>
                    <td className="px-6 py-3.5 text-zinc-400">{f.bestFor}</td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-xs font-medium text-zinc-200">
                      {f.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {plan.productAngles && (
            <div className="grid gap-5 md:grid-cols-2">
              {plan.productAngles.map((pa) => (
                <div
                  key={pa.product}
                  className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6"
                >
                  <h3 className="font-heading text-base font-medium text-white">{pa.product}</h3>
                  <p className="mt-1 font-sans text-xs font-medium text-purple-600">{pa.angle}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-zinc-300">
                    <strong className="font-medium text-white">Hero:</strong> {pa.hero}
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-zinc-400">
                    <strong className="font-medium text-zinc-200">Support:</strong> {pa.support}
                  </p>
                </div>
              ))}
            </div>
          )}

          {plan.suggestedSets && (
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
              <table className="w-full min-w-[500px] text-left font-sans text-sm">
                <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                  <tr>
                    <th className="px-6 py-3.5">Suggested Focus</th>
                    <th className="px-6 py-3.5">Products</th>
                    <th className="px-6 py-3.5">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {plan.suggestedSets.map((s) => (
                    <tr key={s.focus} className="transition-colors duration-200 hover:bg-white/[0.02]">
                      <td className="px-6 py-3.5 font-medium text-white">{s.focus}</td>
                      <td className="px-6 py-3.5 text-zinc-300">{s.items}</td>
                      <td className="whitespace-nowrap px-6 py-3.5 font-medium tabular-nums text-white">
                        {s.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* 6. CAMPAIGN STRUCTURE & BUDGET (Mai Mai) OR ANGLES (Derma Ghor) */}
      {plan.campaignStructure && (
        <section id="structure" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl space-y-10">
            <SectionTitle
              number="04"
              title="Campaign Structure, Scaling Rules & KPIs"
              subtitle={plan.campaignStructure.intro}
            />

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
              <table className="w-full min-w-[660px] text-left font-sans text-sm">
                <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                  <tr>
                    <th className="px-6 py-3.5">Ad Set</th>
                    <th className="px-6 py-3.5">Audience Angle</th>
                    <th className="px-6 py-3.5">Ads</th>
                    <th className="px-6 py-3.5">Daily</th>
                    <th className="px-6 py-3.5">7 Days</th>
                    <th className="px-6 py-3.5">14 Days</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {plan.campaignStructure.adSets.map((as) => (
                    <tr key={as.name} className="transition-colors duration-200 hover:bg-white/[0.02]">
                      <td className="px-6 py-3.5 font-medium text-white">{as.name}</td>
                      <td className="px-6 py-3.5 text-zinc-300">{as.audience}</td>
                      <td className="whitespace-nowrap px-6 py-3.5 text-zinc-400">{as.ads}</td>
                      <td className="whitespace-nowrap px-6 py-3.5 font-medium tabular-nums text-white">
                        {as.daily}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 tabular-nums text-zinc-300">
                        {as.d7}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 tabular-nums text-zinc-300">
                        {as.d14}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-purple-600/15 font-semibold text-white">
                    <td className="px-6 py-3.5" colSpan={3}>
                      Total (All 5 Ad Sets — Ad Spend Only)
                    </td>
                    <td className="px-6 py-3.5 tabular-nums">{plan.campaignStructure.totalRow.daily}</td>
                    <td className="px-6 py-3.5 tabular-nums">{plan.campaignStructure.totalRow.d7}</td>
                    <td className="px-6 py-3.5 tabular-nums">{plan.campaignStructure.totalRow.d14}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-zinc-400">
              {plan.campaignStructure.paymentNote}
            </p>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <h3 className="font-heading text-xl font-medium text-white">Six Budget Rules</h3>
                <ul className="space-y-3 border-t border-white/[0.08] pt-4">
                  {plan.budgetRules.map((rule) => (
                    <li
                      key={rule}
                      className="grid grid-cols-[auto_1fr] gap-3 font-sans text-sm leading-relaxed text-zinc-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-heading text-xl font-medium text-white">What We Measure</h3>
                <ul className="divide-y divide-white/[0.06] border-t border-white/[0.08]">
                  {plan.kpis.map((k) => (
                    <li key={k.metric} className="py-3">
                      <p className="font-heading text-sm font-medium text-white">{k.metric}</p>
                      <p className="mt-0.5 font-sans text-xs text-zinc-400">{k.tells}</p>
                      <p className="mt-1 font-sans text-xs font-medium text-purple-600">{k.action}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {plan.angles && (
        <section id="angles" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionTitle number="04" title="Four Content Angles (Single SKU Testing)" />

            <div className="grid gap-5 md:grid-cols-2">
              {plan.angles.map((a) => (
                <div
                  key={a.code}
                  className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-xs font-semibold text-purple-600">{a.code}</span>
                    <span className="font-sans text-xs text-zinc-500">{a.creatives}</span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-xl font-medium text-white">{a.name}</h3>
                  <p className="mt-1 font-sans text-xs text-zinc-400">{a.audience}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-zinc-300">{a.message}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. CREATIVE BATCH & AD COPY */}
      <section id="creatives" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <SectionTitle
            number="05"
            title={`First Creative Batch (${plan.creatives.length}) & Roman Bangla Copy`}
          />

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[600px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Creative</th>
                  <th className="px-5 py-3.5">Details</th>
                  <th className="px-5 py-3.5">Format</th>
                  <th className="px-5 py-3.5">Stage / Ad Set</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.creatives.map((cr) => (
                  <tr key={cr.num} className="transition-colors duration-200 hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 font-sans text-xs font-medium text-zinc-500 tabular-nums">
                      {String(cr.num).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-white">{cr.name}</td>
                    <td className="px-5 py-3.5 text-zinc-300">{cr.detail}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">{cr.format}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs font-medium text-zinc-200">
                      {cr.stage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {plan.comboHighlight && (
            <div className="rounded-2xl border border-purple-600/30 bg-purple-600/[0.06] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2.5 font-heading text-lg font-medium text-white">
                  <Layers className="h-5 w-5 text-purple-600" />
                  {plan.comboHighlight.title}
                </h3>
                <span className="font-sans text-sm font-semibold tabular-nums text-white">
                  Regular total: {plan.comboHighlight.regularTotal}
                </span>
              </div>
              <ul className="mt-4 space-y-1.5 font-sans text-sm text-zinc-200">
                {plan.comboHighlight.items.map((item) => (
                  <li key={item}>&bull; {item}</li>
                ))}
              </ul>
              <p className="mt-3 font-sans text-xs text-amber-200/90">{plan.comboHighlight.note}</p>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {plan.adCopies.map((copy) => (
              <div
                key={copy.label}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/40"
              >
                <p className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-purple-600">
                  <MessageSquare className="h-4 w-4 shrink-0 text-purple-600" />
                  <span>{copy.label}</span>
                </p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-zinc-200">{copy.text}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-white/[0.08] pt-8">
            <h3 className="font-heading text-lg font-medium text-white">
              Inbox Conversion Playbook
            </h3>
            <ul className="grid gap-2.5 md:grid-cols-2">
              {plan.inboxRules.map((rule) => (
                <li
                  key={rule}
                  className="grid grid-cols-[auto_1fr] gap-2.5 font-sans text-sm leading-relaxed text-zinc-300"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. CALENDAR / REFERENCE IDS / TEARDOWN */}
      {plan.calendar && (
        <section id="calendar" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionTitle number="06" title="Two-Week Shoot & Publish Calendar" />
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { title: 'Week 1 — Produce', rows: plan.calendar.week1 },
                { title: 'Week 2 — Publish', rows: plan.calendar.week2 },
              ].map((week) => (
                <div
                  key={week.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6"
                >
                  <h3 className="inline-flex items-center gap-2 font-heading text-base font-medium text-white">
                    <Calendar className="h-4 w-4 text-purple-600" />
                    <span>{week.title}</span>
                  </h3>
                  <div className="mt-4 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                    {week.rows.map((row) => (
                      <div key={row.day} className="py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-sans text-xs font-semibold text-white">
                            {row.day}
                          </span>
                          <span className="font-sans text-xs font-medium text-purple-600">
                            {row.output}
                          </span>
                        </div>
                        <p className="mt-1 font-sans text-xs sm:text-sm leading-relaxed text-zinc-400">
                          {row.work}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {plan.referenceLibraryIds && (
        <section id="references" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionTitle number="06" title="Meta Ads Library Reference IDs" />
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
              <table className="w-full min-w-[640px] text-left font-sans text-sm">
                <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                  <tr>
                    <th className="px-5 py-3.5">Ad</th>
                    <th className="px-5 py-3.5">Page</th>
                    <th className="px-5 py-3.5">Since</th>
                    <th className="px-5 py-3.5">Format</th>
                    <th className="px-5 py-3.5">Library ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {plan.referenceLibraryIds.map((ref) => (
                    <tr key={ref.id} className="transition-colors duration-200 hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 text-white">{ref.ad}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-zinc-300">{ref.page}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">{ref.since}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">{ref.format}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 font-sans text-xs font-medium tabular-nums text-zinc-200">
                        {ref.id}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {plan.copyThisAvoidThat && (
        <section id="teardown" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl space-y-8">
            <SectionTitle number="07" title="Copy This vs. Avoid That" />
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
              <table className="w-full min-w-[560px] text-left font-sans text-sm">
                <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-emerald-400">
                  <tr>
                    <th className="px-5 py-3.5">Copy This</th>
                    <th className="px-5 py-3.5">Reference</th>
                    <th className="px-5 py-3.5">Derma Ghor Version</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {plan.copyThisAvoidThat.copyThis.map((row) => (
                    <tr key={row.item} className="transition-colors duration-200 hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 font-medium text-white">{row.item}</td>
                      <td className="px-5 py-3.5 text-zinc-400">{row.ref}</td>
                      <td className="px-5 py-3.5 text-zinc-300">{row.version}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t-2 border-rose-500/40 pt-5">
              <h3 className="font-heading text-base font-medium text-rose-300">Avoid That</h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {plan.copyThisAvoidThat.avoidThat.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[auto_1fr] gap-2.5 font-sans text-sm leading-relaxed text-zinc-300"
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 9. LAUNCH CHECKLIST, DO/DON'T & NEXT STEPS */}
      <section id="checklist" className="scroll-mt-32 border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl space-y-10">
          <SectionTitle number="08" title="Before Launch Checklist & Next Steps" />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border-t-2 border-emerald-500/50 pt-5">
              <h3 className="font-heading text-lg font-medium text-white">Do</h3>
              <ul className="mt-4 space-y-2.5 font-sans text-sm text-zinc-300">
                {plan.dos.map((d) => (
                  <li key={d} className="grid grid-cols-[auto_1fr] gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={2.5} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t-2 border-rose-500/50 pt-5">
              <h3 className="font-heading text-lg font-medium text-white">Do Not</h3>
              <ul className="mt-4 space-y-2.5 font-sans text-sm text-zinc-300">
                {plan.donts.map((d) => (
                  <li key={d} className="grid grid-cols-[auto_1fr] gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-6">
            <h3 className="font-heading text-base font-medium text-amber-300">
              Items to Confirm Before Launch [CONFIRM]
            </h3>
            <ul className="mt-3 space-y-1.5 font-sans text-sm text-amber-100/90">
              {plan.confirmItems.map((item, idx) => (
                <li key={item}>
                  {idx + 1}. {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[500px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#16161A] text-xs font-semibold text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Step</th>
                  <th className="px-5 py-3.5">Action</th>
                  <th className="px-5 py-3.5">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.nextSteps.map((ns) => (
                  <tr key={ns.step} className="transition-colors duration-200 hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 font-sans text-xs font-medium text-zinc-500 tabular-nums">
                      0{ns.step}
                    </td>
                    <td className="px-5 py-3.5 text-zinc-200">{ns.action}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs font-medium text-zinc-400">
                      {ns.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-sans text-xs leading-relaxed text-zinc-500">
            <strong className="font-semibold text-zinc-400">Sources:</strong> {plan.sourceNote}
          </p>
        </div>
      </section>

      {/* 10. NEXT BLUEPRINT */}
      {nextPlan && nextPlan.slug !== plan.slug && (
        <section className="border-b border-white/[0.08] bg-[#09090B] px-4 py-14 md:px-8 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-purple-600/40 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-2 font-sans text-xs font-semibold text-purple-600">
                  Next Strategy Blueprint
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-white">
                  {nextPlan.client}: {nextPlan.title}
                </h3>
                <p className="mt-2 font-sans text-xs text-zinc-400">
                  {nextPlan.industry} &middot; {nextPlan.docPages}-Page Blueprint &middot;{' '}
                  {nextPlan.date}
                </p>
              </div>
              <Link
                href={`/campaign-plans/${nextPlan.slug}`}
                className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 font-sans text-sm font-semibold text-[#09090B] transition-colors duration-200 hover:bg-zinc-200"
              >
                <span>Read next blueprint</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 11. MASTER CTA */}
      <section className="bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-8 sm:p-12 md:p-16 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
            <h2 className="max-w-3xl font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Want a Campaign Plan Like This For Your Business?
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-zinc-300">
              Frame Cipher audits your competitors in Meta Ads Library, builds your ad-set budget
              plan, maps content pillars, and prepares launch-ready creative briefs before you spend
              a dollar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PosterButton href="/contact">Book a Strategy Call</PosterButton>
              <PosterButton href="/services/paid-advertising/meta-ads" variant="outline">
                Explore Meta Ads Service
              </PosterButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
