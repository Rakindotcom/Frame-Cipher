/**
 * Writing portfolio preview.
 *
 * Renders real delivered writing samples as linked cards. Content writing
 * samples open natively on-site at /writing-samples/[slug] so visitors stay
 * on Frame Cipher with full dark-mode typography.
 */
import Link from 'next/link'
import {
  contentWritingSamples,
  videoScriptSamples,
  filterWritingSamples,
  slugifyWritingSample,
} from '../../data/writingWork'

export default function WritingPortfolioPreview({
  type = 'content',
  category = null,
  items = null,
  limit = null,
  title = 'Writing portfolio.',
  description = null,
  archiveHref = null,
  archiveLabel = 'Browse full archive',
  columns = 3,
}) {
  const source =
    items && items.length > 0
      ? items
      : type === 'video'
      ? videoScriptSamples
      : contentWritingSamples

  const categories = category
    ? Array.isArray(category)
      ? category
      : [category]
    : null

  const filtered = filterWritingSamples(source, categories)
  const samples = limit && limit > 0 ? filtered.slice(0, limit) : filtered
  if (samples.length === 0) return null

  const gridColsClass =
    columns === 2
      ? 'md:grid-cols-2'
      : columns === 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : 'sm:grid-cols-2 lg:grid-cols-3'

  const isInternalArchive =
    typeof archiveHref === 'string' && archiveHref.startsWith('/')

  return (
    <section
      id="writing-portfolio"
      className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 md:px-8 md:py-28 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
              {title}
            </h2>
            {description && (
              <p className="text-base sm:text-lg font-normal leading-relaxed text-zinc-200">
                {description}
              </p>
            )}
          </div>
          {archiveHref &&
            (isInternalArchive ? (
              <Link
                href={archiveHref}
                className="group inline-flex min-h-[48px] h-[48px] items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-6 text-[14px] font-medium leading-none text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/[0.25] hover:bg-white/[0.08] shrink-0 whitespace-nowrap"
              >
                <span>{archiveLabel.replace('→', '').trim()}</span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 text-lg leading-none transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                >
                  &rarr;
                </span>
              </Link>
            ) : (
              <a
                href={archiveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] h-[48px] items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] px-6 text-[14px] font-medium leading-none text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/[0.25] hover:bg-white/[0.08] shrink-0 whitespace-nowrap"
              >
                <span>{archiveLabel.replace('→', '').trim()}</span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 text-lg leading-none transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                >
                  &rarr;
                </span>
              </a>
            ))}
        </div>

        <div className={`grid gap-6 ${gridColsClass}`}>
          {samples.map((sample, idx) => {
            const slug = sample.slug || slugifyWritingSample(sample.title)
            const internalHref = `/writing-samples/${slug}`

            return (
              <article
                key={`${sample.url || slug}-${idx}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-purple-400">
                      {sample.category}
                    </span>
                    {sample.client && (
                      <span className="font-mono text-[11px] font-medium text-zinc-500">
                        {sample.client}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-heading text-lg md:text-xl font-semibold leading-snug tracking-tight text-white">
                    {sample.title}
                  </h3>
                </div>

                <Link
                  href={internalHref}
                  className="mt-6 pt-4 border-t border-white/[0.08] inline-flex items-center gap-1.5 text-xs font-medium text-purple-400 hover:text-purple-300 transition-colors duration-150"
                >
                  <span>Read sample</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
