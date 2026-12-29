const approaches = [
  {
    approach: '2D Motion Graphics',
    fits: 'Clear communication and flexible visual storytelling',
    uses: 'Explainers, typography, infographics, social content',
  },
  {
    approach: '2D Character Animation',
    fits: 'Stories that benefit from illustrated characters',
    uses: 'Education, campaigns, brand storytelling',
  },
  {
    approach: '3D Animation',
    fits: 'Depth, product detail, realistic visualization',
    uses: 'Product demos, product visualization, technical concepts',
  },
  {
    approach: 'Hybrid 2D + 3D',
    fits: 'Projects needing different visual techniques',
    uses: 'Product campaigns, advanced explainers, branded content',
  },
]

export default function ApproachComparison() {
  return (
    <section
      id="2d-vs-3d"
      className="scroll-mt-24 border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            2D vs. 3D Animation: Which Approach Fits Your Project?
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
            The choice between 2D and 3D should come from the communication problem, not simply the visual style. If you are unsure which approach fits, we can recommend a direction after reviewing the message, audience, platform, and production scope.
          </p>
        </div>

        <div className="mt-12 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#18181B]/60 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-6 py-4 font-medium">Approach</th>
                  <th className="px-6 py-4 font-medium">Usually Fits</th>
                  <th className="px-6 py-4 font-medium">Typical Uses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm text-zinc-300">
                {approaches.map((row) => (
                  <tr
                    key={row.approach}
                    className="transition-colors duration-200 hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-heading font-medium text-white whitespace-nowrap">
                      {row.approach}
                    </td>
                    <td className="px-6 py-4 leading-relaxed text-zinc-200">{row.fits}</td>
                    <td className="px-6 py-4 leading-relaxed text-zinc-300">{row.uses}</td>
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
