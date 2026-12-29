const rows = [
  {
    area: 'Brand Strategy',
    defines: 'Positioning, audience, differentiation, personality, messaging direction',
    purpose: 'Determines what the brand should stand for',
  },
  {
    area: 'Brand Identity',
    defines: 'Logo, color, typography, imagery, graphic language, visual expression',
    purpose: 'Determines how the brand looks',
  },
  {
    area: 'Brand Voice',
    defines: 'Tone, language, messaging, terminology',
    purpose: 'Determines how the brand sounds',
  },
  {
    area: 'Brand Guidelines',
    defines: 'Rules for applying the system',
    purpose: 'Helps teams use the brand consistently',
  },
]

export default function BrandComparisonTable() {
  return (
    <section
      id="brand-comparison"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Brand Identity vs. Brand Strategy vs. Brand Guidelines
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            These terms are often used interchangeably, but they describe different parts of the branding process. A complete branding project connects all four so visual expression and communication stay aligned.
          </p>
        </div>

        <div className="mt-12 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#18181B]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-6 py-4 font-medium">Area</th>
                  <th className="px-6 py-4 font-medium">What It Defines</th>
                  <th className="px-6 py-4 font-medium">Main Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm text-zinc-300">
                {rows.map((row) => (
                  <tr
                    key={row.area}
                    className="transition-colors duration-200 hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-heading font-medium text-white whitespace-nowrap">
                      {row.area}
                    </td>
                    <td className="px-6 py-4 leading-relaxed text-zinc-200">{row.defines}</td>
                    <td className="px-6 py-4 leading-relaxed text-zinc-300">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
