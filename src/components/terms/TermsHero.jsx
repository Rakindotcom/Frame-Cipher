import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const quickLinks = [
  { id: 'agreement', label: 'Agreement' },
  { id: 'services', label: 'Services' },
  { id: 'calculators', label: 'Free Tools' },
  { id: 'ip', label: 'IP Rights' },
  { id: 'agreements', label: 'Client Contracts' },
  { id: 'law', label: 'Governing Law' },
]

export default function TermsHero() {
  return (
    <header className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 pb-14 pt-28 text-white sm:px-6 md:px-8 md:pb-20 md:pt-36">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Row */}
        <div className="mb-8 border-b border-white/10 pb-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[1.1px] text-zinc-400"
          >
            <Link href="/" className="transition-colors duration-200 hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <span className="font-semibold text-purple-400">Terms of Service</span>
          </nav>
        </div>

        {/* Hero Body */}
        <div className="max-w-3xl">
          <h1 className="font-heading text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl">
            <span className="block text-white">Terms &amp; Conditions</span>
            <span className="block text-purple-600">of Use.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-zinc-300 sm:text-base">
            Clear guidelines governing use of the Frame Cipher website, project inquiries, free advertising calculators, intellectual property, and client service engagements.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="rounded-full border border-white/[0.1] bg-[#121214] px-3.5 py-1.5 font-medium text-zinc-200">
              Last updated: December 29, 2026
            </span>
            <span className="rounded-full border border-white/[0.1] bg-[#121214] px-3.5 py-1.5 font-medium text-zinc-300">
              Jurisdiction: Bangladesh
            </span>
            <span className="rounded-full border border-white/[0.1] bg-[#121214] px-3.5 py-1.5 font-medium text-zinc-300">
              Applies to framecipher.info
            </span>
          </div>

          {/* Mobile / Quick Jump Strip */}
          <nav
            aria-label="Terms quick sections"
            className="mt-8 flex items-center gap-2 overflow-x-auto border-t border-white/[0.08] pt-6 no-scrollbar lg:hidden"
          >
            {quickLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[40px] shrink-0 items-center rounded-full border border-white/[0.08] bg-[#121214] px-4 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-purple-600/60 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
