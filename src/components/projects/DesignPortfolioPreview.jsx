import Link from 'next/link'
import { designWorks, getDesignsByCategory } from '../../data/designProjects'

/**
 * Selected creative / design work archive.
 * Surfaces categorized real logo, packaging, print, thumbnail, and social design proof.
 */
export const designArchive = designWorks

export default function DesignPortfolioPreview({
  items = null,
  category = 'all',
  limit = 4,
  startIndex = 0,
  title = 'Creative work that carries the brand.',
  description = null,
  buttonText = 'View full creative archive',
  buttonHref = '/projects#branding-work',
}) {
  const source =
    items && items.length > 0
      ? items
      : category && category !== 'all'
      ? getDesignsByCategory(category, null)
      : designArchive
  const displayed = source.slice(startIndex, startIndex + limit)

  if (!displayed || displayed.length === 0) return null

  const gridColsClass =
    displayed.length === 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : displayed.length === 2
      ? 'sm:grid-cols-2'
      : displayed.length === 1
      ? 'max-w-xl mx-auto'
      : 'md:grid-cols-3'

  return (
    <section
      id="design-portfolio"
      className="relative isolate border-t border-white/[0.08] bg-[#09090B] px-4 py-20 text-white md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.06] tracking-tight text-white">
              {title}
            </h2>
            {description && (
              <p className="text-base font-normal leading-relaxed text-zinc-200 md:text-lg">
                {description}
              </p>
            )}
          </div>
          <Link
            href={buttonHref}
            className="group inline-flex min-h-[48px] h-[48px] items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-6 text-[14px] font-medium leading-none text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/[0.25] hover:bg-white/[0.08] shrink-0 whitespace-nowrap"
          >
            <span>{buttonText.replace('→', '').trim()}</span>
            <span
              aria-hidden="true"
              className="ml-1.5 text-lg leading-none transition-transform duration-200 group-hover:translate-x-1 shrink-0"
            >
              &rarr;
            </span>
          </Link>
        </div>

        <div className={`grid gap-6 ${gridColsClass}`}>
          {displayed.map((work, idx) => {
            const useContain = work.category === 'logo' || work.category === 'packaging'
            return (
              <article
                key={work.src || idx}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <Link href={buttonHref} aria-label={`View ${work.title || 'creative archive'}`} className="block">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden ${
                      useContain ? 'bg-[#09090B] p-4' : 'bg-zinc-950'
                    }`}
                  >
                    <img
                      src={work.src}
                      alt={work.alt || work.title || `Frame Cipher selected creative work ${work.number || idx + 1}`}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        useContain ? 'object-contain' : 'object-cover object-top'
                      }`}
                      loading="lazy"
                    />
                  </div>
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                        {work.label || 'Creative archive'}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-zinc-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    {work.title && (
                      <h3 className="mt-2 font-heading text-base font-medium leading-snug tracking-tight text-white">
                        {work.title}
                      </h3>
                    )}
                    <p className="mt-2 text-xs md:text-sm font-normal leading-relaxed text-zinc-300">
                      {work.summary ||
                        'Visual identity, campaign graphics, packaging, and social-ready design produced in-house.'}
                    </p>
                  </div>
                  <Link
                    href={buttonHref}
                    className="mt-4 inline-flex min-h-[40px] items-center justify-between border-t border-white/[0.08] pt-3 text-xs font-medium text-white transition-colors hover:text-purple-600"
                  >
                    <span>Open in archive</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
