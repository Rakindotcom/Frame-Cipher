'use client'

import React from 'react'
import { Sparkles, Check } from 'lucide-react'

const keyPrinciples = [
  'Custom Strategy, Not a Template',
  'Works With Your Existing Team',
  "Honest About What's Realistic",
]

export default function WhyRightTeam() {
  return (
    <section className="relative isolate border-b border-white/[0.08] bg-[#09090B] px-4 py-20 sm:px-6 md:px-8 md:py-28 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight text-white">
            Why We&apos;re the Right SEO Strategy Team.
          </h2>
          <div className="space-y-4 text-base sm:text-lg font-normal leading-relaxed text-zinc-300 pt-2">
            <p>
              A generic SEO playbook applied to a specific business usually wastes months chasing priorities that don&apos;t actually fit that business&apos;s situation. We build strategy around your actual constraints, internal resources, technical limitations, and realistic timelines, instead of handing over a template that assumes you have a dedicated content team and an unlimited dev backlog.
            </p>
            <p className="text-zinc-400">
              Consulting only works when the advice is something you can genuinely act on with what you actually have.
            </p>
          </div>
        </div>

        {/* Featured Strategic Quote Banner */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-8 md:p-10 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-500/20 before:to-transparent">
          <div className="flex items-start gap-4">
            <Sparkles className="h-7 w-7 text-purple-600 shrink-0 mt-1" />
            <div className="space-y-6">
              <blockquote className="font-heading text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-white leading-snug">
                &ldquo;The best SEO strategy is the one your team can actually execute, not the most theoretically complete one. A roadmap that assumes resources you don&apos;t have isn&apos;t a strategy, it&apos;s a wish list.&rdquo;
              </blockquote>
              <div className="grid gap-3 sm:grid-cols-3 border-t border-white/[0.06] pt-6">
                {keyPrinciples.map((principle) => (
                  <div
                    key={principle}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300 font-mono"
                  >
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" strokeWidth={2.5} />
                    <span>{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
