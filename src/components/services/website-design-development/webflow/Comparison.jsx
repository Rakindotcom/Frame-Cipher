'use client'

import React from 'react'

const comparisonData = [
  {
    factor: 'Visual Design Control',
    webflow: 'Strong',
    wordpress: 'Strong with custom themes/builds',
    wix: 'Strong',
    highlight: 'webflow',
  },
  {
    factor: 'CMS & Structured Content',
    webflow: 'Strong',
    wordpress: 'Very strong',
    wix: 'Strong',
    highlight: 'webflow',
  },
  {
    factor: 'Marketing-Team Editing',
    webflow: 'Strong',
    wordpress: 'Strong with the right setup',
    wix: 'Strong',
    highlight: 'webflow',
  },
  {
    factor: 'Custom Code',
    webflow: 'Strong',
    wordpress: 'Very high flexibility',
    wix: 'Supported within platform constraints',
  },
  {
    factor: 'Animations & Interactions',
    webflow: 'Strong',
    wordpress: 'Depends on implementation',
    wix: 'Strong',
    highlight: 'webflow',
  },
  {
    factor: 'Integrations',
    webflow: 'APIs, apps, custom code',
    wordpress: 'Large plugin ecosystem and APIs',
    wix: 'Apps and integrations',
  },
  {
    factor: 'Localization',
    webflow: 'Supported',
    wordpress: 'Broad options through plugins/custom setup',
    wix: 'Supported',
  },
  {
    factor: 'Ecommerce',
    webflow: 'Suitable for selected use cases',
    wordpress: 'Strong',
    wix: 'Suitable for many business stores',
  },
  {
    factor: 'Infrastructure',
    webflow: 'Managed platform',
    wordpress: 'More technical management',
    wix: 'Managed platform',
    highlight: 'webflow',
  },
  {
    factor: 'Best Fit',
    webflow: 'Design-led marketing sites with structured content',
    wordpress: 'Content-heavy or highly extensible websites',
    wix: 'Businesses wanting easy website management and built-in tools',
  },
]

const platformRecommendations = [
  {
    platform: 'When We Recommend Webflow',
    desc: 'Webflow is often a practical fit when design precision, structured content, marketing-team editing, responsive control, and a managed hosting environment are important.',
  },
  {
    platform: 'When We Recommend WordPress',
    desc: 'WordPress can make more sense when the project requires a broad plugin ecosystem, complex publishing workflows, or functionality that fits naturally into the WordPress ecosystem.',
  },
  {
    platform: 'When We Recommend Wix',
    desc: 'Wix can be suitable when fast deployment, simple management, and built-in business functionality are more important than deeper design-system control.',
  },
]

export default function Comparison() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Webflow vs WordPress vs Wix.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The right website platform depends on design requirements, content workflows, editing needs, integrations, ecommerce complexity, and long-term technical requirements.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="overflow-x-auto scrollbar-none">
            <table className="w-full min-w-[700px] text-left">
              <thead className="border-b border-white/[0.08] bg-[#18181B]/50">
                <tr>
                  <th className="p-4 sm:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Factor</th>
                  <th className="p-4 sm:p-6 font-mono text-xs uppercase tracking-wider text-white bg-purple-600/[0.06]">Webflow</th>
                  <th className="p-4 sm:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">WordPress</th>
                  <th className="p-4 sm:p-6 font-mono text-xs uppercase tracking-wider text-zinc-400">Wix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm sm:text-base font-normal">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="transition-colors duration-200 hover:bg-[#18181B]/60">
                    <td className="p-4 sm:p-6 font-medium text-white">{row.factor}</td>
                    <td className="p-4 sm:p-6 font-medium text-white bg-purple-600/[0.04]">
                      {row.webflow}
                    </td>
                    <td className="p-4 sm:p-6 text-zinc-300">{row.wordpress}</td>
                    <td className="p-4 sm:p-6 text-zinc-300">{row.wix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommendation Scenarios - Modality B Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {platformRecommendations.map((card, i) => (
            <div
              key={i}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
            >
              <div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">0{i + 1}</span>
                <h3 className="mt-4 font-heading text-lg sm:text-xl font-medium tracking-tight text-white">
                  {card.platform}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
