import Link from 'next/link'
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react'
import { STRATEGY_PLANS } from '@/data/strategyPlans'

export default function StrategyPlansSection({ variant = 'section' }) {
  const content = (
    <div className="min-w-0">
      <div className="flex min-w-0 flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 max-w-2xl">
          <h3 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl md:text-4xl">
            Facebook Ads Campaign &amp; Content Plans
          </h3>
          <p className="mt-2.5 font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
            Competitor research, ad-set budgets, content pillars, and launch-ready Roman Bangla
            creative briefs prepared before ad spend begins.
          </p>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/[0.12] bg-[#18181B] px-3.5 py-2 font-sans text-xs font-medium text-zinc-200">
          <FileText className="h-3.5 w-3.5 shrink-0 text-purple-600" />
          <span>{STRATEGY_PLANS.length} Pre-Launch Blueprints</span>
        </span>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
        {STRATEGY_PLANS.map((plan, index) => (
          <article
            key={plan.slug}
            className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors duration-200 hover:border-purple-600/40 hover:bg-[#16161A] sm:p-6"
          >
            {/* Top row: bare icon/meta + index */}
            <div className="flex min-w-0 items-center justify-between gap-2">
              <span className="truncate font-sans text-xs font-medium text-zinc-400">
                {plan.industry} &bull; {plan.docPages} pages &bull; {plan.date}
              </span>
              <span className="shrink-0 font-mono text-xs text-zinc-500 tabular-nums">
                0{index + 1}
              </span>
            </div>

            {/* Title & concise summary */}
            <div className="mt-4 min-w-0">
              <p className="font-sans text-xs font-medium text-purple-600">
                {plan.client} &mdash; Pre-Launch Plan
              </p>
              <h4 className="mt-1.5 font-heading text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl">
                <Link
                  href={`/campaign-plans/${plan.slug}`}
                  className="transition-colors duration-200 hover:text-purple-400 focus-visible:outline-none focus-visible:underline"
                >
                  {plan.title}
                </Link>
              </h4>
              <p className="mt-2.5 line-clamp-3 font-sans text-sm leading-relaxed text-zinc-400">
                {plan.subtitle}
              </p>
            </div>

            {/* Key stats 2x2 */}
            <dl className="mt-6 grid min-w-0 grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-5">
              {plan.highlights.map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 rounded-xl border border-white/[0.06] bg-black/30 px-3.5 py-3"
                >
                  <dt className="truncate font-sans text-[11px] font-medium text-zinc-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 truncate font-heading text-sm font-semibold tabular-nums text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Footer pinned to bottom for equal heights */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <span className="inline-flex min-w-0 items-center gap-1.5 font-sans text-xs text-zinc-400">
                <ShieldCheck className="h-4 w-4 shrink-0 text-purple-600" />
                <span className="truncate">Pre-launch plan (no live ROAS claimed)</span>
              </span>
              <Link
                href={`/campaign-plans/${plan.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2 font-sans text-xs font-semibold text-white transition-colors duration-200 hover:border-purple-600 hover:bg-purple-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
              >
                <span>Read Blueprint</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )

  if (variant === 'embedded') {
    return <div className="mt-16 min-w-0 border-t border-white/[0.08] pt-14">{content}</div>
  }

  return (
    <section
      id="campaign-plans"
      className="relative isolate scroll-mt-28 overflow-x-hidden border-b border-white/[0.08] bg-[#09090B] px-4 py-16 text-white md:px-8 md:py-24"
    >
      <div className="mx-auto min-w-0 max-w-7xl">{content}</div>
    </section>
  )
}
