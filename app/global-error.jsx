'use client'

import { AlertTriangle, RotateCcw } from 'lucide-react'

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="bg-[#09090B] text-white antialiased">
        <main className="flex min-h-screen items-center justify-center px-4 py-16">
          <div className="w-full max-w-xl rounded-2xl border border-white/[0.1] bg-[#121214] p-8 shadow-2xl sm:p-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Application error
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              We hit an unexpected issue while loading Frame Cipher. Please retry or refresh the page.
            </p>
            {error?.digest && (
              <p className="mt-3 font-mono text-xs text-zinc-500">
                Reference ID: {error.digest}
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-purple-500"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reload page</span>
              </button>
              <a
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/[0.16] bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/[0.08]"
              >
                Go home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
