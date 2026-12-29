import {
  LayoutDashboard,
  FileText,
  ImageIcon,
  BarChart3,
  Settings,
  UserRound,
  Inbox,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  href: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  badge?: string;
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

export const adminNavGroups: AdminNavGroup[] = [
  {
    label: "Workspace",
    items: [
      { href: "/admin", label: "Dashboard", shortLabel: "Overview", icon: LayoutDashboard },
      { href: "/admin/leads", label: "Leads & Bookings", shortLabel: "Leads", icon: Inbox, badge: "New" },
      { href: "/admin/cms", label: "Blog CMS", shortLabel: "CMS", icon: FileText },
      { href: "/admin/authors", label: "Author Profiles", shortLabel: "Authors", icon: UserRound },
      { href: "/admin/media", label: "Media Library", shortLabel: "Media", icon: ImageIcon },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { href: "/admin/tools-analytics", label: "Services Analytics", shortLabel: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "System",
    items: [{ href: "/admin/settings", label: "Settings", shortLabel: "Settings", icon: Settings }],
  },
];

export const adminNavItems: AdminNavItem[] = adminNavGroups.flatMap((g) => g.items);

export function isAdminNavActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getAdminNavItem(pathname: string | null) {
  return adminNavItems.find((item) => isAdminNavActive(pathname, item.href));
}
