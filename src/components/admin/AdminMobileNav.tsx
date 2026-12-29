"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, ExternalLink } from "lucide-react";
import { destroyAdminSession } from "@/lib/admin/auth";
import { adminNavItems, isAdminNavActive } from "@/components/admin/adminNav";
import { AdminBrand, AdminNavList } from "@/components/admin/AdminSidebar";
import { cx } from "@/components/admin/ui";

const PRIMARY_HREFS = ["/admin", "/admin/leads", "/admin/cms", "/admin/media", "/admin/tools-analytics"];

export function AdminMobileNav() {
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    void destroyAdminSession();
    window.location.href = "/admin/login";
  };

  const primaryTabs = PRIMARY_HREFS.map((href) => adminNavItems.find((item) => item.href === href)).filter(
    (item): item is NonNullable<typeof item> => Boolean(item)
  );

  return (
    <>
      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Mobile admin navigation"
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[#E4E4E7] bg-white/95 px-1 py-1.5 backdrop-blur-md lg:hidden"
      >
        {primaryTabs.map((tab) => {
          const isActive = isAdminNavActive(pathname, tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cx(
                "flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg px-1 py-1 transition-colors",
                isActive ? "text-[#7C3AED]" : "text-[#71717A] hover:text-[#09090B]"
              )}
            >
              <span
                className={cx(
                  "flex h-7 w-10 items-center justify-center rounded-md transition-colors",
                  isActive && "bg-[#F5F3FF]"
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="mt-0.5 max-w-full truncate text-[11px] font-medium">{tab.shortLabel}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className={cx(
            "flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg px-1 py-1 transition-colors",
            isDrawerOpen ? "text-[#7C3AED]" : "text-[#71717A] hover:text-[#09090B]"
          )}
          aria-label="Open more admin menu"
        >
          <span className="flex h-7 w-10 items-center justify-center rounded-md">
            <Menu className="h-4 w-4" />
          </span>
          <span className="mt-0.5 max-w-full truncate text-[11px] font-medium">More</span>
        </button>
      </nav>

      {/* Slide-over drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#09090B]/50 backdrop-blur-[2px]"
            onClick={() => setIsDrawerOpen(false)}
            aria-hidden="true"
          />

          <aside className="admin-sidebar relative z-10 flex w-72 max-w-[85vw] flex-col bg-[#09090B] shadow-[0_12px_32px_-8px_rgba(9,9,11,0.35)]">
            <div className="flex h-16 items-center justify-between border-b border-white/[0.06] px-4">
              <AdminBrand />
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2 py-5">
              <AdminNavList onNavigate={() => setIsDrawerOpen(false)} />
            </div>

            <div className="space-y-1 border-t border-white/[0.06] p-3">
              <Link
                href="/"
                target="_blank"
                className="flex h-9 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-100"
              >
                <ExternalLink className="h-4 w-4 text-zinc-500" />
                <span>Open public site</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex h-9 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
