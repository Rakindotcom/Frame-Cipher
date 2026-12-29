"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, ExternalLink } from "lucide-react";
import { destroyAdminSession } from "@/lib/admin/auth";
import { adminNavGroups, isAdminNavActive } from "@/components/admin/adminNav";
import { cx } from "@/components/admin/ui";

export function AdminBrand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#18181B] p-1.5">
        <img
          src="/logo.webp"
          alt="Frame Cipher"
          className="h-full w-full object-contain"
          onError={(e) => {
            e.currentTarget.src = "/logo.png";
          }}
        />
      </span>
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-sm font-semibold tracking-tight text-white">Frame Cipher</span>
          <span className="block truncate text-xs text-zinc-500">Admin workspace</span>
        </span>
      )}
    </Link>
  );
}

export function AdminNavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin navigation" className="space-y-6">
      {adminNavGroups.map((group) => (
        <div key={group.label}>
          <p className="mb-1.5 px-3 text-xs font-medium text-zinc-500">{group.label}</p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = isAdminNavActive(pathname, item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "group relative flex h-9 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors",
                      active ? "bg-white/[0.08] text-white" : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
                    )}
                  >
                    {active && <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-[#A78BFA]" />}
                    <Icon className={cx("h-4 w-4 shrink-0", active ? "text-[#A78BFA]" : "text-zinc-500 group-hover:text-zinc-300")} />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="rounded-md bg-[#7C3AED]/20 px-1.5 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminSidebarFooter() {
  const handleLogout = () => {
    void destroyAdminSession();
    window.location.href = "/admin/login";
  };

  return (
    <div className="space-y-1 border-t border-white/[0.06] p-3">
      <Link
        href="/"
        target="_blank"
        className="flex h-9 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-100"
      >
        <ExternalLink className="h-4 w-4 text-zinc-500" />
        <span className="flex-1 truncate">View live site</span>
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="flex h-9 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
      >
        <LogOut className="h-4 w-4" />
        <span>Sign out</span>
      </button>

      <div className="mt-2 flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-xs font-semibold text-white">
          M
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[13px] font-medium text-zinc-100">Administrator</span>
          <span className="block truncate text-xs text-zinc-500">framecipher.info</span>
        </span>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside className="admin-sidebar hidden w-[248px] shrink-0 select-none flex-col bg-[#09090B] lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex">
      <div className="flex h-16 shrink-0 items-center border-b border-white/[0.06] px-4">
        <AdminBrand />
      </div>
      <div className="flex-1 overflow-y-auto px-2 py-5">
        <AdminNavList />
      </div>
      <AdminSidebarFooter />
    </aside>
  );
}
