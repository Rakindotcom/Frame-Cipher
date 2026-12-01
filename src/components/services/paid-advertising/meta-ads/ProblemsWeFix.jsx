'use client'

import React from 'react'
import { RefreshCw, Activity, TrendingUp, Layers, Sparkles, BarChart3, X, Check } from 'lucide-react'
import PosterButton from '../../../home/PosterButton'

const problems = [
  {
    num: '01',
    icon: RefreshCw,
    title: 'Creative Fatigue',
    symptom: 'Ad worked strongly for 2 weeks, then CPA tripled as frequency spiked',
    body: 'An ad can work strongly and then weaken as the audience sees it repeatedly. We monitor creative performance and audience exposure so fatigue is identified before a previously useful asset becomes the sole driver of declining performance.',
    fix: 'Systematic hook rotation, UGC concept refreshes & multi-angle backup assets',
  },
  {
    num: '02',
    icon: Activity,
    title: 'Weak Conversion Signals',
    symptom: 'Meta delivers ads to cheap link-clickers who bounce immediately',
    body: 'Meta cannot optimize effectively toward a business outcome if the account is sending incomplete, duplicated, or poorly configured conversion data. We review event tracking, Pixel implementation, Conversions API where applicable, and the relationship between reported conversions and actual business actions.',
    fix: 'Server-side CAPI integration with event deduplication & High Match Quality',
  },
  {
    num: '03',
    icon: TrendingUp,
    title: 'Rising Cost Per Result',
    symptom: 'Steadily increasing CAC with diminishing marginal returns on spend',
    body: 'A higher cost per lead or purchase can come from several sources. We look at the combination of creative performance, offer, audience, competition, conversion rate, landing page, frequency, and campaign structure rather than assuming the audience alone is responsible.',
    fix: 'Full-funnel diagnosis isolating offer friction, post-click CRO & ad relevance',
  },
  {
    num: '04',
    icon: Layers,
    title: 'Fragmented Campaign Structure',
    symptom: '15 small ad sets stuck in "Learning Limited" burning budget',
    body: 'Too many campaigns, ad sets, and small audiences can divide the available data and budget. We look for unnecessary fragmentation and simplify the account where a more consolidated structure can provide clearer learning and stronger budget allocation.',
    fix: 'Account consolidation into high-liquidity Advantage+ testing & scaling silos',
  },
  {
    num: '05',
    icon: Sparkles,
    title: 'Weak Offer-to-Creative Fit',
    symptom: 'High impressions, good CTR, but visitors refuse to purchase or submit forms',
    body: 'Sometimes the audience is not the problem. If the creative does not make the offer clear, demonstrate value, answer objections, or give the user a strong reason to act, changing the targeting may not solve the underlying issue. We test the message and offer alongside the audience and campaign structure.',
    fix: 'Value proposition overhaul, objection-handling copy & risk-reversal guarantees',
  },
  {
    num: '06',
    icon: BarChart3,
    title: 'Tracking & Attribution Gaps',
    symptom: 'Ads Manager reports 50 purchases, but Shopify or CRM only shows 20',
    body: 'Platform reporting can become harder to interpret when website, CRM, Pixel, CAPI, and business data are disconnected. We identify measurement gaps so campaign decisions are based on better, verified information.',
    fix: 'First-party attribution auditing, UTM parameter standardization & CRM sync',
  },
]

export default function ProblemsWeFix() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Modality E: Sticky Diagnostic Anchor (5 cols) + Comparative Problem-to-Fix Ledger (7 cols) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              Common Meta Ads Problems We Fix.
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
              Many struggling Meta campaigns are not failing because Facebook or Instagram don&apos;t work. They are failing because of fatigued creative, broken conversion signals, or an overly fragmented account structure.
            </p>

            {/* Diagnostic Audit Anchor Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 space-y-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
              <h3 className="font-heading text-xl font-medium tracking-tight text-white">
                Not sure why your cost per acquisition is climbing?
              </h3>
              <p className="text-sm font-normal text-zinc-300 leading-relaxed">
                Every engagement starts with a comprehensive account audit that analyzes your ad fatigue curves, CAPI match scores, frequency caps, and audience saturation before any budget is spent.
              </p>
              <div className="pt-2">
                <PosterButton href="/contact" variant="primary" className="w-full justify-center whitespace-nowrap">
                  Get Your Free Account Audit &rarr;
                </PosterButton>
              </div>
            </div>
          </div>

          {/* Right Column: 6 Structured Problem → Fix Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {problems.map((problem) => {
              const Icon = problem.icon
              return (
                <div
                  key={problem.num}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-8 space-y-5 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <Icon
                      className="h-7 w-7 text-purple-600 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                      {problem.num}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {problem.title}
                  </h3>

                  <p className="text-sm sm:text-base font-normal leading-relaxed text-zinc-300">
                    {problem.body}
                  </p>

                  {/* Comparative Symptom (X) vs Fix (Check) Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
                    <div className="flex items-start gap-2.5">
                      <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <div className="space-y-1">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                          Symptom
                        </span>
                        <p className="text-sm font-normal text-zinc-300 leading-snug">
                          {problem.symptom}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <div className="space-y-1">
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                          How We Fix It
                        </span>
                        <p className="text-sm font-normal text-zinc-200 leading-snug">
                          {problem.fix}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
