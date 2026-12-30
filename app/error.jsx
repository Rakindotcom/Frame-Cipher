'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RotateCcw } from 'lucide-react'

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log error reference safely in client console without leaking server internals to UI.
    if (error?.digest) {
      console.error('[App Error]', error.digest)
    }
  }, [error])

  return (
    <main className="min-h-[70vh] bg-[#09090B] px-4 py-28 text-white sm:px-6 md:px-8 md:py-36">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/[0.1] bg-[#121214] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] sm:p-12">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-6 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Something went wrong
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-zinc-300">
            An unexpected error interrupted this page. You can try loading it again or return to the homepage.
          </p>
          {error?.digest && (
            <p className="mt-3 font-mono text-xs text-zinc-500">
              Reference ID: {error.digest}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-purple-600 px-6 py-2.5 font-sans text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121214]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try again</span>
            </button>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/[0.16] bg-white/[0.04] px-6 py-2.5 font-sans text-sm font-medium text-white transition-colors duration-200 hover:border-purple-600/50 hover:bg-white/[0.08]"
            >
              Return home
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
