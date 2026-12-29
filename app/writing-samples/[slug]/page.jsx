import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, BookOpen, Clock, FileText, Building2 } from 'lucide-react'
import writingSamplesContent from '@/data/writingSamplesContent.json'
import { siteUrl } from '@/data/agency'
import {
  contentWritingSamples,
  videoScriptSamples,
  slugifyWritingSample,
  CATEGORY_SERVICE_ROUTE,
} from '@/data/writingWork'
import PosterButton from '@/components/home/PosterButton'

export async function generateStaticParams() {
  return Object.keys(writingSamplesContent).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const sample = writingSamplesContent[slug]

  if (!sample) {
    return {
      title: 'Writing Sample Not Found | Framecipher',
    }
  }

  return {
    title: `${sample.title} | Writing Sample | Framecipher`,
    description: `${sample.category} writing sample for ${sample.client} by Framecipher (${sample.wordCount.toLocaleString()} words).`,
    alternates: {
      canonical: `${siteUrl.replace(/\/$/, '')}/writing-samples/${slug}`,
    },
    robots: {
      index: false,
      follow: true,
    },
  }
}

export default async function WritingSamplePage({ params }) {
  const { slug } = await params
  const sample = writingSamplesContent[slug]

  if (!sample) {
    notFound()
  }

  const readMinutes = Math.max(1, Math.round((sample.wordCount || 200) / 200))
  const serviceRoute = CATEGORY_SERVICE_ROUTE[sample.category] || {
    href: '/services/content-writing',
    label: 'Content Writing Services',
  }

  const allSamples = [...contentWritingSamples, ...videoScriptSamples]
  const relatedSamples = allSamples
    .filter(
      (item) =>
        item.category === sample.category &&
        slugifyWritingSample(item.title) !== sample.slug
    )
    .slice(0, 3)

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      {/* Editorial Sample Header */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 pt-28 pb-14 sm:px-6 md:px-8 md:pt-36 md:pb-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-8">
            <Link
              href={serviceRoute.href}
              className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors duration-150"
            >
              <ArrowLeft className="h-4 w-4 text-purple-600" aria-hidden="true" />
              <span>Back to {serviceRoute.label}</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400 mb-5">
            <span className="text-purple-400 font-medium">{sample.category}</span>
            {sample.client && (
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                {sample.client}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <FileText className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
              {sample.wordCount.toLocaleString()} words
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
              {readMinutes} min read
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight text-white">
            {sample.title}
          </h1>
        </div>
      </section>

      {/* Full Delivered Copy Body */}
      <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-14 sm:px-6 md:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <article className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 sm:p-10 md:p-12">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-5 mb-8">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono text-zinc-400">
                <BookOpen className="h-4 w-4 text-purple-600" aria-hidden="true" />
                <span>Delivered Writing Sample</span>
              </div>
              <span className="font-mono text-xs text-zinc-500">
                Framecipher Archive
              </span>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-zinc-200">
              {sample.blocks.map((block, index) => {
                if (block.type === 'h2') {
                  return (
                    <h2
                      key={index}
                      className="pt-6 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-snug"
                    >
                      {block.text}
                    </h2>
                  )
                }

                if (block.type === 'h3') {
                  return (
                    <h3
                      key={index}
                      className="pt-4 font-heading text-xl font-semibold tracking-tight text-white leading-snug"
                    >
                      {block.text}
                    </h3>
                  )
                }

                if (block.type === 'ul') {
                  return (
                    <ul
                      key={index}
                      className="my-4 space-y-2.5 pl-5 list-disc marker:text-purple-500 text-zinc-200"
                    >
                      {block.items.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )
                }

                if (block.type === 'ol') {
                  return (
                    <ol
                      key={index}
                      className="my-4 space-y-2.5 pl-5 list-decimal marker:text-purple-400 text-zinc-200"
                    >
                      {block.items.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ol>
                  )
                }

                if (block.type === 'table') {
                  return (
                    <div
                      key={index}
                      className="my-6 overflow-x-auto rounded-xl border border-white/[0.1] bg-[#0D0D10]"
                    >
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        {block.headers && block.headers.length > 0 && (
                          <thead>
                            <tr className="border-b border-white/[0.1] bg-white/[0.04]">
                              {block.headers.map((header, hIdx) => (
                                <th
                                  key={hIdx}
                                  className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-white align-top whitespace-pre-line"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                        )}
                        <tbody className="divide-y divide-white/[0.07]">
                          {(block.rows || []).map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors duration-150 hover:bg-white/[0.02]"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 align-top leading-relaxed whitespace-pre-line ${
                                    cIdx === 0
                                      ? 'font-medium text-white'
                                      : 'text-zinc-300'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                }

                return (
                  <p key={index} className="text-zinc-200 leading-relaxed whitespace-pre-line">
                    {block.text}
                  </p>
                )
              })}
            </div>
          </article>
        </div>
      </section>

      {/* Related Samples in Same Category */}
      {relatedSamples.length > 0 && (
        <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-8">
              More {sample.category} Samples
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedSamples.map((rel) => {
                const relSlug = slugifyWritingSample(rel.title)
                return (
                  <article
                    key={relSlug}
                    className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#18181B]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-purple-400">{rel.category}</span>
                        <span className="text-zinc-500">{rel.client}</span>
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-semibold leading-snug tracking-tight text-white">
                        {rel.title}
                      </h3>
                    </div>

                    <Link
                      href={`/writing-samples/${relSlug}`}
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
      )}

      {/* Conversion CTA */}
      <section className="relative isolate bg-[#09090B] px-4 py-16 sm:px-6 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 sm:p-12 md:p-14 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
                Need {serviceRoute.label} like this for your business?
              </h2>
              <p className="text-base leading-relaxed text-zinc-300">
                Tell us about your audience, goals, and content priorities. Our in-house
                team will recommend a practical starting scope.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <PosterButton href="/contact" variant="primary">
                Get a Free Consultation
              </PosterButton>
              <PosterButton href={serviceRoute.href} variant="outline">
                Explore {serviceRoute.label}
              </PosterButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
