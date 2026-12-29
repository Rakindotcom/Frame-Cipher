"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar, AdminBrand } from "@/components/admin/AdminSidebar";
import { AdminMobileNav } from "@/components/admin/AdminMobileNav";
import { exchangeIdTokenForSession } from "@/lib/admin/auth";
import { isAuthorizedAdmin, subscribeToIdTokenChanges } from "@/lib/firebase";
import "@/components/admin/admin-theme.css";

const ADMIN_LIGHT_THEME = `
  html, body {
    background-color: #F6F6F7 !important;
    color-scheme: light !important;
  }
  body {
    color: #09090B !important;
  }
`;

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) return;
    let cancelled = false;

    const unsubscribe = subscribeToIdTokenChanges(async (user) => {
      if (cancelled) return;
      try {
        if (!await isAuthorizedAdmin(user)) throw new Error("Not authorized");
        await exchangeIdTokenForSession(await user!.getIdToken());
        if (!cancelled) setIsAuthenticated(true);
      } catch {
        if (!cancelled) {
          setIsAuthenticated(false);
          window.location.href = "/admin/login?session=expired";
        }
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [isLoginPage]);

  if (isLoginPage) {
    return (
      <>
        <style>{ADMIN_LIGHT_THEME}</style>
        <div className="admin-shell min-h-screen bg-[#F6F6F7] text-[#09090B]">{children}</div>
      </>
    );
  }

  if (isAuthenticated === null || !isAuthenticated) {
    return (
      <>
        <style>{ADMIN_LIGHT_THEME}</style>
        <div className="admin-shell flex min-h-screen items-center justify-center bg-[#F6F6F7] text-sm text-[#71717A]">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#E4E4E7] bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#7C3AED] border-t-transparent" />
            <span className="font-medium text-[#3F3F46]">Verifying admin session...</span>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{ADMIN_LIGHT_THEME}</style>
      <div className="admin-shell min-h-screen bg-[#F6F6F7] text-[#09090B]">
        {/* Fixed Full-Height Left Sidebar (Desktop) */}
        <AdminSidebar />

        {/* Compact Mobile Top Brand Bar */}
        <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/[0.08] bg-[#09090B] px-4 lg:hidden">
          <AdminBrand />
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#7C3AED] text-xs font-semibold text-white">
            M
          </span>
        </div>

        {/* Main Content Area */}
        <main className="min-w-0 bg-[#F6F6F7] pb-20 lg:pb-10 lg:pl-[248px]">
          {children}
        </main>

        {/* Mobile Bottom Tab Bar & Drawer */}
        <AdminMobileNav />
      </div>
    </>
  );
}
