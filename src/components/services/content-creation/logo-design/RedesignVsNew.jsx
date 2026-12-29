const scenarios = [
  {
    need: 'Existing logo has recognition but looks outdated',
    approach: 'Logo refresh',
  },
  {
    need: 'Typography or proportions need improvement',
    approach: 'Logo refinement',
  },
  {
    need: 'Existing mark has technical limitations',
    approach: 'Logo redesign',
  },
  {
    need: 'Business positioning has changed significantly',
    approach: 'New logo or substantial redesign',
  },
  {
    need: 'New business with no established identity',
    approach: 'New logo design',
  },
  {
    need: 'New product or sub-brand needs identification',
    approach: 'New logo or brand architecture review',
  },
]

export default function RedesignVsNew() {
  return (
    <section
      id="redesign-vs-new"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Logo Redesign vs. New Logo Design
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            Choosing between a redesign and a new logo depends on how much existing recognition your current mark carries. A redesign should solve the underlying problem rather than change the logo simply for the sake of making it look newer.
          </p>
        </div>

        <div className="mt-12 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#18181B]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-6 py-4 font-medium">Need</th>
                  <th className="px-6 py-4 font-medium">Recommended Approach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm text-zinc-300">
                {scenarios.map((row) => (
                  <tr
                    key={row.need}
                    className="transition-colors duration-200 hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 text-zinc-200">{row.need}</td>
                    <td className="px-6 py-4 font-heading font-medium text-white whitespace-nowrap">
                      {row.approach}
                    </td>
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
