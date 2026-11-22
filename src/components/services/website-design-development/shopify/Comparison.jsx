'use client'

import React from 'react'

const comparisonData = [
  {
    factor: 'Infrastructure',
    shopify: 'Managed platform',
    woocommerce: 'Hosting managed by the business/provider',
    magento: 'More technical infrastructure responsibility',
    highlight: 'shopify',
  },
  {
    factor: 'Ease of Management',
    shopify: 'Strong',
    woocommerce: 'Strong with the right WordPress setup',
    magento: 'Requires more technical management',
    highlight: 'shopify',
  },
  {
    factor: 'Theme Customization',
    shopify: 'Strong with Liquid and Online Store 2.0',
    woocommerce: 'Highly flexible',
    magento: 'Highly flexible',
    highlight: 'shopify',
  },
  {
    factor: 'App / Extension Ecosystem',
    shopify: 'Large Shopify ecosystem',
    woocommerce: 'Large WordPress ecosystem',
    magento: 'Strong commerce-focused ecosystem',
  },
  {
    factor: 'B2B',
    shopify: 'Native B2B capabilities with plan differences',
    woocommerce: 'Often requires extensions/custom development',
    magento: 'Strong, especially with Adobe Commerce',
  },
  {
    factor: 'Multi-Market',
    shopify: 'Strong through Shopify Markets',
    woocommerce: 'Possible with additional setup',
    magento: 'Strong for complex multi-store requirements',
    highlight: 'shopify',
  },
  {
    factor: 'Custom Development',
    shopify: 'Apps, APIs, Functions, extensions, headless',
    woocommerce: 'Plugins and custom WordPress development',
    magento: 'Modules, APIs, custom development',
  },
  {
    factor: 'Best Fit',
    shopify: 'Businesses wanting managed ecommerce infrastructure with strong customization',
    woocommerce: 'Businesses wanting WordPress + ecommerce flexibility',
    magento: 'Complex catalogs, B2B, multi-store, or deeper ecommerce architecture',
  },
]

const platformRecommendations = [
  {
    platform: 'When We Recommend Shopify',
    desc: 'Shopify is often a practical fit when managed infrastructure, merchant-friendly administration, fast deployment, a large app ecosystem, and strong storefront customization are priorities.',
  },
  {
    platform: 'When We Recommend WooCommerce',
    desc: 'WooCommerce can make sense when WordPress content management is central to the business and the ecommerce requirements fit naturally within the WordPress ecosystem.',
  },
  {
    platform: 'When We Recommend Magento',
    desc: 'Magento or Adobe Commerce may be more appropriate when the store requires complex catalogs, B2B workflows, multiple storefronts, or deeper ecommerce integrations.',
  },
]

export default function Comparison() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 text-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header: Solid White H2 */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Shopify vs WooCommerce vs Magento.
          </h2>
          <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-300">
            The right ecommerce platform depends on catalog complexity, customization requirements, B2B needs, technical ownership, integrations, budget, and how the business wants to manage the store after launch.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent">
          <div className="overflow-x-auto scrollbar-none">
            <table className="w-full min-w-[720px] text-left">
              <thead className="border-b border-white/[0.08] bg-[#18181B]/50">
                <tr>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-zinc-400">Factor</th>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-white bg-purple-600/[0.06]">Shopify</th>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-zinc-400">WooCommerce</th>
                  <th className="p-5 font-mono text-xs uppercase tracking-wider text-zinc-400">Magento / Adobe Commerce</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm sm:text-base font-normal">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="transition-colors duration-200 hover:bg-[#18181B]/60">
                    <td className="p-5 font-medium text-white">{row.factor}</td>
                    <td className="p-5 font-medium text-white bg-purple-600/[0.04]">
                      {row.shopify}
                    </td>
                    <td className="p-5 text-zinc-300">{row.woocommerce}</td>
                    <td className="p-5 text-zinc-300">{row.magento}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommendation Scenarios: Modality B Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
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
                <p className="mt-3 text-sm font-normal leading-relaxed text-zinc-300">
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
