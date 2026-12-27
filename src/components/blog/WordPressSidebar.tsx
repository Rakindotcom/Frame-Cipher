"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FolderOpen, BookOpen, Mail, CheckCircle2 } from "lucide-react";
import { blogCategorySlug } from "@/lib/blog/getBlogPosts";

export function WordPressSidebar({
  categories = [],
  activeCategory = "All Articles",
  onSelectCategory = null,
  recentPosts = [],
  currentPostSlug = "",
}) {
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput("");
    }
  };

  const filteredRecent = recentPosts
    .filter((p) => p.slug !== currentPostSlug)
    .slice(0, 3);

  return (
    <aside className="space-y-6">
      {/* WIDGET 1: Blog Categories */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] space-y-4 text-white">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="h-5 w-5 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
            <h3 className="font-heading text-base font-medium tracking-tight text-white">
              Blog Categories
            </h3>
          </div>
          <span className="font-mono text-xs text-zinc-400 tabular-nums">
            {categories.length}
          </span>
        </div>

        <div className="space-y-1">
          {categories.map((cat) => {
            const isSelected = activeCategory?.toLowerCase().trim() === cat.toLowerCase().trim();
            const count =
              cat === "All Articles"
                ? recentPosts.length
                : recentPosts.filter((p) => {
                    const catNorm = cat.toLowerCase().trim();
                    const pCatNorm = (p.category || "").toLowerCase().trim();
                    return pCatNorm === catNorm;
                  }).length;

            const className = `w-full min-h-[40px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-200 ${
              isSelected
                ? "bg-purple-600/15 text-white border border-purple-600/40"
                : "text-zinc-300 border border-transparent hover:text-white hover:bg-white/[0.04]"
            }`;

            const content = (
              <>
                <span className="truncate pr-2">{cat}</span>
                <span className="font-mono text-[11px] text-zinc-400 tabular-nums">({count})</span>
              </>
            );

            if (onSelectCategory) {
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={className}
                >
                  {content}
                </button>
              );
            }

            const href = cat === "All Articles" ? "/blog" : `/blog/category/${blogCategorySlug(cat)}`;
            return (
              <Link
                key={cat}
                href={href}
                prefetch={false}
                className={className}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>

      {/* WIDGET 2: Latest Articles */}
      {filteredRecent.length > 0 && (
        <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] space-y-4 text-white">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
              <h3 className="font-heading text-base font-medium tracking-tight text-white">
                Latest Articles
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-400 tabular-nums">
              {filteredRecent.length}
            </span>
          </div>

          <div className="divide-y divide-white/[0.08] space-y-3 pt-1">
            {filteredRecent.map((p) => {
              const imgUrl = p.featuredImage?.url || "/logo.png";
              return (
                <div key={p.slug} className="pt-3 first:pt-0 flex items-start gap-3 group">
                  <Link
                    href={`/blog/${p.slug}`}
                    prefetch={false}
                    className="w-14 h-14 rounded-lg overflow-hidden bg-[#09090B] border border-white/[0.08] shrink-0 block relative group-hover:border-white/[0.16] transition-colors duration-200"
                  >
                    <img
                      src={imgUrl}
                      alt={p.featuredImage?.alt || p.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.src = "/logo.png";
                      }}
                    />
                  </Link>

                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="text-[11px] font-mono text-purple-400 block truncate">
                      {p.category}
                    </span>
                    <Link
                      href={`/blog/${p.slug}`}
                      prefetch={false}
                      className="font-heading font-medium text-sm text-white group-hover:text-purple-300 transition-colors duration-200 line-clamp-2 leading-snug block"
                    >
                      {p.title}
                    </Link>
                    <div className="text-[11px] text-zinc-400 font-mono flex items-center gap-2 tabular-nums">
                      <span>{p.publishDate}</span>
                      <span>&bull;</span>
                      <span>{p.readTime}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WIDGET 3: Newsletter */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121214] p-6 transition-colors duration-200 hover:border-white/[0.16] space-y-4 text-white">
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
          <Mail className="h-5 w-5 text-purple-600" strokeWidth={1.9} aria-hidden="true" />
          <h3 className="font-heading text-base font-medium tracking-tight text-white">
            Growth Newsletter
          </h3>
        </div>

        <div className="space-y-1.5">
          <h4 className="font-heading font-medium text-base text-white">
            Get practical growth playbooks
          </h4>
          <p className="text-xs sm:text-sm font-normal text-zinc-300 leading-relaxed">
            Bi-weekly strategy notes on connected growth systems, offer messaging, and technical conversion infrastructure.
          </p>
        </div>

        {subscribed ? (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>You are subscribed to the newsletter!</span>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="space-y-3 pt-1">
            <input
              type="email"
              placeholder="Your business email..."
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm bg-[#18181B] border border-white/[0.08] text-white placeholder-zinc-500 focus:outline-none focus:border-purple-600 transition-colors duration-200"
              required
            />
            <button
              type="submit"
              className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-purple-500 cursor-pointer"
            >
              Subscribe Free
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}
