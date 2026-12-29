'use client'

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

function MetaItem({ label, value }) {
  return (
    <div className="p-4 sm:p-5 border-b border-white/[0.08]">
      <dt className="font-sans text-xs font-semibold text-zinc-400">
        {label}
      </dt>
      <dd className="mt-1.5 font-sans text-sm sm:text-base font-medium leading-relaxed text-white">
        {value}
      </dd>
    </div>
  )
}

export default function CampaignPlanDetailPage({ plan }) {
  const currentIndex = STRATEGY_PLANS.findIndex((p) => p.slug === plan.slug)
  const nextPlan =
    currentIndex >= 0 && currentIndex < STRATEGY_PLANS.length - 1
      ? STRATEGY_PLANS[currentIndex + 1]
      : STRATEGY_PLANS[0]

  return (
    <main className="min-h-screen bg-[#09090B] text-[#FAFAFA] overflow-x-hidden [overflow-anchor:none]">
      {/* 1. ATMOSPHERIC HERO (Matches CaseStudyDetailHero.jsx) */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] pt-28 pb-16 px-4 sm:px-6 md:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.18),transparent_70%)] blur-[90px] -z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-20 select-none font-heading text-[120px] sm:text-[180px] font-bold tracking-tighter text-white/[0.02] -z-10"
        >
          PLAN
        </span>

        <div className="mx-auto max-w-7xl">
          {/* Single-Line SEO Breadcrumb (Directive #23) + Back Link */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap py-1 font-sans text-xs text-zinc-400 scrollbar-none"
            >
              <Link href="/" className="shrink-0 hover:text-white transition-colors duration-200">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <Link
                href="/projects#paid-ads-work"
                className="shrink-0 hover:text-white transition-colors duration-200"
              >
                Work
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <Link
                href="/services/paid-advertising/meta-ads"
                className="shrink-0 hover:text-white transition-colors duration-200"
              >
                Meta Ads
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <span className="shrink-0 font-medium text-purple-600">{plan.client}</span>
            </nav>

            <Link
              href="/projects#paid-ads-work"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 font-sans text-xs font-medium text-white transition-colors duration-200 hover:border-purple-600/50 hover:bg-white/10 shrink-0"
            >
              <span
                className="transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              >
                &larr;
              </span>
              <span>All Paid Ads Work</span>
            </Link>
          </div>

          <div className="space-y-6 max-w-5xl">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[0.98] tracking-tight text-white">
              <span className="block">{plan.client}</span>
              <span className="block text-purple-600">{plan.title}</span>
            </h1>

            <p className="max-w-3xl font-sans text-base font-normal leading-relaxed text-zinc-300 sm:text-lg md:text-xl">
              {plan.subtitle}
            </p>

            <div className="pt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
              <PosterButton href="/contact">Book a Strategy Call</PosterButton>
              <PosterButton href="/services/paid-advertising/meta-ads" variant="outline">
                Meta Ads Service
              </PosterButton>
            </div>
          </div>

          {/* Connected Architectural Column Band for Plan Highlights */}
          <div className="mt-14 border-t border-white/[0.08] pt-10">
            <div className="relative rounded-2xl border border-white/[0.08] overflow-hidden grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.4)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
              {plan.highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#121214] p-5 sm:p-6 transition-colors duration-200 hover:bg-[#18181B]"
                >
                  <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-semibold leading-tight tracking-tight text-white tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-2 font-sans text-xs font-medium text-zinc-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE DOSSIER & POSITIONING (Matches CaseStudyDetailSnapshot.jsx) */}
      <section className="relative isolate border-b border-white/[0.08] px-4 py-16 md:px-8 md:py-24 bg-[#09090B]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* LEFT (7 cols): Core Positioning + Executive Summary + Pre-Launch Notice */}
            <div className="lg:col-span-7 lg:sticky lg:top-28 self-start space-y-6">
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
                <p className="mb-3 font-sans text-xs font-semibold text-purple-600">
                  Core Positioning Line
                </p>
                <blockquote className="font-heading text-2xl sm:text-3xl font-medium leading-snug tracking-tight text-white">
                  {plan.coreLine}
                </blockquote>
                <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-zinc-300">
                  {plan.coreLineEn}
                </p>

                <ul className="mt-6 grid gap-3 border-t border-white/[0.08] pt-6">
                  {plan.summaryBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="grid grid-cols-[auto_1fr] gap-3 font-sans text-sm sm:text-base leading-relaxed text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-5 font-sans text-sm text-amber-100/90">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <p className="leading-relaxed">
                  <strong className="font-semibold text-amber-300">
                    Pre-Launch Planning Document:
                  </strong>{' '}
                  This blueprint documents strategy, competitor research, creative structure, and ad
                  copy prepared before launch ({plan.date}). No post-launch ROAS or live results are
                  claimed. Items awaiting client confirmation remain marked{' '}
                  <code className="rounded bg-black/40 px-1.5 py-0.5 font-sans text-xs font-semibold text-amber-300">
                    [CONFIRM]
                  </code>
                  .
                </p>
              </div>
            </div>

            {/* RIGHT (5 cols): Executive Dossier Card */}
            <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121214] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
              <div className="p-6 sm:p-8 border-b border-white/[0.08]">
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
                  Executive Dossier
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                  {plan.summary}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 sm:divide-x divide-white/[0.08]">
                <MetaItem label="Client" value={plan.client} />
                <MetaItem label="Industry" value={plan.industry} />
              </div>
              <div className="grid sm:grid-cols-2 sm:divide-x divide-white/[0.08]">
                <MetaItem label="Timeline" value={plan.date} />
                <MetaItem label="Document Length" value={`${plan.docPages} Pages`} />
              </div>

              <div className="p-5 sm:p-6 border-b border-white/[0.08] bg-white/[0.01]">
                <p className="font-sans text-xs font-semibold text-zinc-400">
                  Core Trust Points
                </p>
                <div className="mt-3.5 grid gap-2.5">
                  {plan.trustPoints.map((tp) => (
                    <div
                      key={tp}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-zinc-200"
                    >
                      <ShieldCheck className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                      <span>{tp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-white/[0.02]">
                <p className="font-sans text-xs font-semibold text-zinc-400">
                  Blueprint Focus Areas
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-200">
                  {plan.tags.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS / SKU BENCHMARK */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
              {plan.productsTitle}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214] shadow-[0_15px_40px_rgba(0,0,0,0.3)]">
            <table className="w-full min-w-[560px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                <tr>
                  <th className="px-6 py-4">Product / Seller</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.products.map((p) => (
                  <tr key={p.name} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="px-6 py-4 font-medium text-white">{p.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium tabular-nums text-white">
                      {p.price}
                    </td>
                    <td className="px-6 py-4 text-zinc-300">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {plan.productsFootnote && (
            <p className="font-sans text-sm leading-relaxed text-zinc-400">
              {plan.productsFootnote}
            </p>
          )}
        </div>
      </section>

      {/* 4. COMPETITOR AUDIT & WINNING PATTERNS */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
              Competitor Research &amp; Repeating Patterns
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214] shadow-[0_15px_40px_rgba(0,0,0,0.3)]">
            <table className="w-full min-w-[680px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                <tr>
                  <th className="px-6 py-4">Page</th>
                  <th className="px-6 py-4">Followers</th>
                  <th className="px-6 py-4">Active Ads</th>
                  <th className="px-6 py-4">Pattern</th>
                  <th className="px-6 py-4">CTA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.competitors.map((c) => (
                  <tr key={c.page} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="px-6 py-4 font-medium text-white">{c.page}</td>
                    <td className="whitespace-nowrap px-6 py-4 tabular-nums text-zinc-400">
                      {c.followers}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium tabular-nums text-white">
                      {c.ads}
                    </td>
                    <td className="px-6 py-4 text-zinc-300">{c.pattern}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs text-zinc-400">{c.cta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {plan.standoutAds.map((ad, idx) => (
              <article
                key={ad.ad}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 transition-colors duration-200 hover:border-purple-600/40 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/0 hover:before:via-purple-600/40 before:to-transparent"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-xs font-semibold text-purple-600">
                    {ad.page}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')} &bull; Since {ad.since}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-medium tracking-tight text-white">
                  {ad.ad}
                </h3>
                <p className="mt-2.5 font-sans text-sm sm:text-base leading-relaxed text-zinc-300">
                  {ad.lesson}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {plan.patterns.map((p, idx) => (
              <div
                key={p.title}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-purple-600/40"
              >
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-heading text-lg font-medium tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-300">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTENT PILLARS & FORMATS */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
              Content Pillars, Formats &amp; 5-Beat Structure
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[620px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                <tr>
                  <th className="px-6 py-4">Pillar</th>
                  <th className="px-6 py-4">Share</th>
                  <th className="px-6 py-4">Job</th>
                  <th className="px-6 py-4">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.pillars.map((pillar) => (
                  <tr key={pillar.name} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="px-6 py-4 font-medium text-white">{pillar.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium tabular-nums text-white">
                      {pillar.share}
                    </td>
                    <td className="px-6 py-4 text-zinc-300">{pillar.job}</td>
                    <td className="px-6 py-4 text-zinc-400">{pillar.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {plan.fiveBeats.map((b, idx) => (
              <div
                key={b.time}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-5 hover:border-purple-600/40 transition-colors duration-200"
              >
                <span className="font-mono text-xs text-purple-600 tabular-nums">
                  0{idx + 1} · {b.time}
                </span>
                <h3 className="mt-2 font-heading text-base font-medium tracking-tight text-white">
                  {b.beat}
                </h3>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-zinc-300">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[640px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                <tr>
                  <th className="px-6 py-4">Format</th>
                  <th className="px-6 py-4">Spec</th>
                  <th className="px-6 py-4">Best For</th>
                  <th className="px-6 py-4">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.formats.map((f) => (
                  <tr key={f.format} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="px-6 py-4 font-medium text-white">{f.format}</td>
                    <td className="px-6 py-4 text-zinc-300">{f.spec}</td>
                    <td className="px-6 py-4 text-zinc-400">{f.bestFor}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-zinc-200">
                      {f.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {plan.productAngles && (
            <div className="grid gap-6 md:grid-cols-2">
              {plan.productAngles.map((pa) => (
                <div
                  key={pa.product}
                  className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-7 hover:border-purple-600/40 transition-colors duration-200"
                >
                  <h3 className="font-heading text-lg font-medium tracking-tight text-white">
                    {pa.product}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-medium text-purple-600">{pa.angle}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-zinc-300">
                    <strong className="font-semibold text-white">Hero:</strong> {pa.hero}
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-zinc-400">
                    <strong className="font-semibold text-zinc-200">Support:</strong> {pa.support}
                  </p>
                </div>
              ))}
            </div>
          )}

          {plan.suggestedSets && (
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
              <table className="w-full min-w-[520px] text-left font-sans text-sm">
                <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                  <tr>
                    <th className="px-6 py-4">Suggested Focus</th>
                    <th className="px-6 py-4">Products</th>
                    <th className="px-6 py-4">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {plan.suggestedSets.map((s) => (
                    <tr key={s.focus} className="hover:bg-white/[0.02] transition-colors duration-200">
                      <td className="px-6 py-4 font-medium text-white">{s.focus}</td>
                      <td className="px-6 py-4 text-zinc-300">{s.items}</td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium tabular-nums text-white">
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

      {/* 6. CAMPAIGN STRUCTURE & BUDGET (Mai Mai) OR CONTENT ANGLES (Derma Ghor) */}
      {plan.campaignStructure && (
        <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
                Campaign Structure, Scaling Rules &amp; KPIs
              </h2>
              <p className="mt-4 font-sans text-base leading-relaxed text-zinc-300">
                {plan.campaignStructure.intro}
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
              <table className="w-full min-w-[680px] text-left font-sans text-sm">
                <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                  <tr>
                    <th className="px-6 py-4">Ad Set</th>
                    <th className="px-6 py-4">Audience Angle</th>
                    <th className="px-6 py-4">Ads</th>
                    <th className="px-6 py-4">Daily</th>
                    <th className="px-6 py-4">7 Days</th>
                    <th className="px-6 py-4">14 Days</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {plan.campaignStructure.adSets.map((as) => (
                    <tr key={as.name} className="hover:bg-white/[0.02] transition-colors duration-200">
                      <td className="px-6 py-4 font-medium text-white">{as.name}</td>
                      <td className="px-6 py-4 text-zinc-300">{as.audience}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-zinc-400">{as.ads}</td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium tabular-nums text-white">
                        {as.daily}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 tabular-nums text-zinc-200">
                        {as.d7}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 tabular-nums text-zinc-200">
                        {as.d14}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-purple-600/15 font-semibold text-white">
                    <td className="px-6 py-4" colSpan={3}>
                      Total (All 5 Ad Sets — Ad Spend Only)
                    </td>
                    <td className="px-6 py-4 tabular-nums">{plan.campaignStructure.totalRow.daily}</td>
                    <td className="px-6 py-4 tabular-nums">{plan.campaignStructure.totalRow.d7}</td>
                    <td className="px-6 py-4 tabular-nums">{plan.campaignStructure.totalRow.d14}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="font-sans text-sm leading-relaxed text-zinc-400">
              {plan.campaignStructure.paymentNote}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
                <h3 className="font-heading text-2xl font-medium tracking-tight text-white">
                  Six Budget Rules
                </h3>
                <ul className="mt-5 space-y-3 border-t border-white/[0.08] pt-5">
                  {plan.budgetRules.map((rule) => (
                    <li
                      key={rule}
                      className="grid grid-cols-[auto_1fr] gap-3 font-sans text-sm sm:text-base text-zinc-300"
                    >
                      <Check
                        className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
                <h3 className="font-heading text-2xl font-medium tracking-tight text-white">
                  What We Measure
                </h3>
                <ul className="mt-5 space-y-4 border-t border-white/[0.08] pt-5">
                  {plan.kpis.map((k) => (
                    <li
                      key={k.metric}
                      className="border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0"
                    >
                      <p className="font-heading text-base font-medium text-white">{k.metric}</p>
                      <p className="mt-0.5 font-sans text-sm text-zinc-400">{k.tells}</p>
                      <p className="mt-1 font-sans text-xs font-medium text-purple-600">
                        {k.action}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {plan.angles && (
        <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
                Four Content Angles (Single SKU Testing)
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {plan.angles.map((a) => (
                <div
                  key={a.code}
                  className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 hover:border-purple-600/40 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-purple-600">{a.code}</span>
                    <span className="font-sans text-xs text-zinc-400">{a.creatives}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-2xl font-medium tracking-tight text-white">
                    {a.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-sm text-zinc-400">{a.audience}</p>
                  <p className="mt-3 font-sans text-base leading-relaxed text-zinc-300">
                    {a.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. CREATIVE BATCH & AD COPY */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
              First Creative Batch ({plan.creatives.length}) &amp; Roman Bangla Copy
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[620px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Creative</th>
                  <th className="px-5 py-4">Details</th>
                  <th className="px-5 py-4">Format</th>
                  <th className="px-5 py-4">Stage / Ad Set</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.creatives.map((cr) => (
                  <tr key={cr.num} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="px-5 py-4 font-mono text-xs text-zinc-500 tabular-nums">
                      {String(cr.num).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-4 font-medium text-white">{cr.name}</td>
                    <td className="px-5 py-4 text-zinc-300">{cr.detail}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-zinc-400">{cr.format}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-zinc-200">
                      {cr.stage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {plan.comboHighlight && (
            <div className="rounded-2xl border border-purple-600/30 bg-purple-600/[0.07] p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2.5 font-heading text-xl font-medium tracking-tight text-white">
                  <Layers className="h-5 w-5 text-purple-600" />
                  {plan.comboHighlight.title}
                </h3>
                <span className="font-sans text-sm font-semibold tabular-nums text-white">
                  Regular total: {plan.comboHighlight.regularTotal}
                </span>
              </div>
              <ul className="mt-4 space-y-2 font-sans text-sm sm:text-base text-zinc-200">
                {plan.comboHighlight.items.map((item) => (
                  <li key={item}>&bull; {item}</li>
                ))}
              </ul>
              <p className="mt-4 font-sans text-xs text-amber-200/90">{plan.comboHighlight.note}</p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {plan.adCopies.map((copy) => (
              <div
                key={copy.label}
                className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 hover:border-purple-600/40 transition-colors duration-200"
              >
                <p className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-purple-600">
                  <MessageSquare className="h-4 w-4 shrink-0 text-purple-600" />
                  <span>{copy.label}</span>
                </p>
                <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-zinc-200">
                  {copy.text}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-9">
            <h3 className="font-heading text-xl font-medium tracking-tight text-white">
              Inbox Conversion Playbook
            </h3>
            <ul className="mt-4 space-y-3 border-t border-white/[0.08] pt-4">
              {plan.inboxRules.map((rule) => (
                <li
                  key={rule}
                  className="grid grid-cols-[auto_1fr] gap-3 font-sans text-sm sm:text-base text-zinc-300"
                >
                  <Check
                    className="h-4 w-4 text-emerald-400 shrink-0 mt-1"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. CALENDAR / REFERENCE IDS / TEARDOWN */}
      {(plan.calendar || plan.referenceLibraryIds || plan.copyThisAvoidThat) && (
        <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl space-y-12">
            {plan.calendar && (
              <div className="space-y-8">
                <div className="max-w-3xl">
                  <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
                    Two-Week Shoot &amp; Publish Calendar
                  </h2>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                  {[
                    { title: 'Week 1 — Produce', rows: plan.calendar.week1 },
                    { title: 'Week 2 — Publish', rows: plan.calendar.week2 },
                  ].map((week) => (
                    <div
                      key={week.title}
                      className="rounded-2xl border border-white/[0.08] bg-[#121214] p-7"
                    >
                      <h3 className="inline-flex items-center gap-2.5 font-heading text-lg font-medium text-white">
                        <Calendar className="h-4 w-4 text-purple-600" />
                        <span>{week.title}</span>
                      </h3>
                      <div className="mt-5 space-y-4 border-t border-white/[0.08] pt-4">
                        {week.rows.map((row) => (
                          <div
                            key={row.day}
                            className="border-b border-white/[0.06] pb-3.5 last:border-b-0 last:pb-0"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-sans text-xs font-semibold text-white">
                                {row.day}
                              </span>
                              <span className="font-sans text-xs font-medium text-purple-600">
                                {row.output}
                              </span>
                            </div>
                            <p className="mt-1.5 font-sans text-sm leading-relaxed text-zinc-400">
                              {row.work}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {plan.referenceLibraryIds && (
              <div className="space-y-8">
                <div className="max-w-3xl">
                  <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
                    Meta Ads Library Reference IDs
                  </h2>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
                  <table className="w-full min-w-[660px] text-left font-sans text-sm">
                    <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                      <tr>
                        <th className="px-5 py-4">Ad</th>
                        <th className="px-5 py-4">Page</th>
                        <th className="px-5 py-4">Since</th>
                        <th className="px-5 py-4">Format</th>
                        <th className="px-5 py-4">Library ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {plan.referenceLibraryIds.map((ref) => (
                        <tr key={ref.id} className="hover:bg-white/[0.02] transition-colors duration-200">
                          <td className="px-5 py-4 text-white">{ref.ad}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-zinc-300">{ref.page}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-zinc-400">{ref.since}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-zinc-400">
                            {ref.format}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 font-mono text-xs tabular-nums text-zinc-200">
                            {ref.id}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {plan.copyThisAvoidThat && (
              <div className="space-y-8">
                <div className="max-w-3xl">
                  <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
                    Copy This vs. Avoid That
                  </h2>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
                  <table className="w-full min-w-[580px] text-left font-sans text-sm">
                    <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-emerald-400">
                      <tr>
                        <th className="px-5 py-4">Copy This</th>
                        <th className="px-5 py-4">Reference</th>
                        <th className="px-5 py-4">Derma Ghor Version</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {plan.copyThisAvoidThat.copyThis.map((row) => (
                        <tr key={row.item} className="hover:bg-white/[0.02] transition-colors duration-200">
                          <td className="px-5 py-4 font-medium text-white">{row.item}</td>
                          <td className="px-5 py-4 text-zinc-400">{row.ref}</td>
                          <td className="px-5 py-4 text-zinc-300">{row.version}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-7">
                  <h3 className="font-heading text-lg font-medium text-rose-300">Avoid That</h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {plan.copyThisAvoidThat.avoidThat.map((item) => (
                      <li
                        key={item}
                        className="grid grid-cols-[auto_1fr] gap-2.5 font-sans text-sm leading-relaxed text-zinc-300"
                      >
                        <X className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. BEFORE LAUNCH CHECKLIST, DO/DON'T & NEXT STEPS */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.02] tracking-tight text-white">
              Before Launch Checklist &amp; Next Steps
            </h2>
          </div>

          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-7">
            <h3 className="font-heading text-lg font-medium text-amber-300">
              Items to Confirm Before Launch [CONFIRM]
            </h3>
            <ul className="mt-4 space-y-2 font-sans text-sm sm:text-base text-amber-100/90">
              {plan.confirmItems.map((item, idx) => (
                <li key={item}>
                  {idx + 1}. {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-7">
              <h3 className="font-heading text-lg font-medium text-emerald-400">Do</h3>
              <ul className="mt-4 space-y-2.5 font-sans text-sm sm:text-base text-zinc-200">
                {plan.dos.map((d) => (
                  <li key={d} className="grid grid-cols-[auto_1fr] gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald-400 mt-1"
                      strokeWidth={2.5}
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-7">
              <h3 className="font-heading text-lg font-medium text-rose-400">Do Not</h3>
              <ul className="mt-4 space-y-2.5 font-sans text-sm sm:text-base text-zinc-200">
                {plan.donts.map((d) => (
                  <li key={d} className="grid grid-cols-[auto_1fr] gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-rose-400 mt-1" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121214]">
            <table className="w-full min-w-[520px] text-left font-sans text-sm">
              <thead className="border-b border-white/[0.08] bg-[#18181B] font-sans text-xs font-semibold text-zinc-300">
                <tr>
                  <th className="px-6 py-4">Step</th>
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {plan.nextSteps.map((ns) => (
                  <tr key={ns.step} className="hover:bg-white/[0.02] transition-colors duration-200">
                    <td className="px-6 py-4 font-mono text-xs text-zinc-500 tabular-nums">
                      0{ns.step}
                    </td>
                    <td className="px-6 py-4 text-zinc-200">{ns.action}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-zinc-400">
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

      {/* 10. NEXT BLUEPRINT (Matches CaseStudyDetailNext.jsx) */}
      {nextPlan && nextPlan.slug !== plan.slug && (
        <section className="relative isolate border-b border-white/[0.08] px-4 py-16 md:px-8 md:py-20 bg-[#09090B]">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-10 md:p-12 transition-colors duration-200 hover:border-purple-600/40 shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
              <div className="max-w-3xl">
                <p className="mb-2 font-sans text-xs font-semibold text-purple-600">
                  Next Strategy Blueprint
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium leading-tight tracking-tight text-white">
                  {nextPlan.client}: {nextPlan.title}
                </h3>
                <p className="mt-2.5 font-sans text-xs font-medium text-zinc-400">
                  {nextPlan.industry} &bull; {nextPlan.docPages}-Page Blueprint &bull; {nextPlan.date}
                </p>
              </div>
              <Link
                href={`/campaign-plans/${nextPlan.slug}`}
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#FAFAFA] px-8 font-sans text-sm font-semibold text-[#09090B] transition-colors duration-200 hover:bg-white shrink-0 shadow-lg"
              >
                <span>Read next blueprint</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 11. MASTER CTA SECTION (Matches CaseStudyDetailPage.jsx) */}
      <section className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#121214] p-8 sm:p-12 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/50 before:to-transparent">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div>
                <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[0.98] tracking-tight text-white">
                  Want a Campaign Plan Like This For Your Business?
                </h2>
              </div>
              <span
                aria-hidden="true"
                className="hidden lg:block select-none font-heading text-7xl xl:text-8xl font-medium leading-none tracking-tight text-white/20 shrink-0"
              >
                &rarr;
              </span>
            </div>

            <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
              <p className="max-w-2xl font-sans text-base font-normal leading-relaxed text-zinc-300 md:text-lg">
                Frame Cipher audits your competitors in Meta Ads Library, builds your ad-set budget
                plan, maps content pillars, and prepares launch-ready creative briefs before you
                spend a dollar.
              </p>
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                <PosterButton href="/contact">Book a Strategy Call</PosterButton>
                <PosterButton href="/services/paid-advertising/meta-ads" variant="outline">
                  Explore Meta Ads Service
                </PosterButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
