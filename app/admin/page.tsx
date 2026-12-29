"use client";

import React, { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { RealAnalyticsDashboard } from "@/components/admin/analytics/RealAnalyticsDashboard";
import { type AnalyticsSummary } from "@/lib/analytics/firestore-analytics";
import { FRAMECIPHER_REGISTRY } from "@/lib/registry/servicesRegistry";
import {
  PageContainer,
  StatCard,
  Card,
  CardHeader,
  Button,
  Badge,
  tableClass,
  theadClass,
  thClass,
  tdClass,
  trClass,
} from "@/components/admin/ui";
import {
  Download,
  ExternalLink,
  Activity,
  TrendingUp,
  Zap,
  Users,
} from "lucide-react";

const PILLAR_COLORS = ["#7C3AED", "#0EA5E9", "#10B981", "#F59E0B", "#EC4899", "#0D9488"];

interface AgencyServiceRow {
  name: string;
  discipline: string;
  href: string;
  keyDeliverable: string;
  status: string;
}

const FRAMECIPHER_SERVICES: AgencyServiceRow[] = [
  {
    name: "Webflow Enterprise Architecture",
    discipline: "Webflow & Development",
    href: "/services/webflow-development",
    keyDeliverable: "Tokenized CSS, Multi-Locale, Sub-100ms LCP",
    status: "Active",
  },
  {
    name: "360° Full-Funnel Growth Marketing",
    discipline: "Growth & Acquisition",
    href: "/services/performance-marketing",
    keyDeliverable: "Paid Acquisition, CAC Optimization, 4.8x ROAS",
    status: "Active",
  },
  {
    name: "Kinetic UI/UX Design System",
    discipline: "UI/UX & Branding",
    href: "/services/branding-design",
    keyDeliverable: "Figma Tokens, Motion Choreography, Design System",
    status: "Active",
  },
  {
    name: "Technical & Programmatic B2B SEO",
    discipline: "Search Architecture",
    href: "/services/b2b-seo-agency",
    keyDeliverable: "Relational Schema, Topic Clusters, Link Velocity",
    status: "Active",
  },
  {
    name: "Brand Identity & Positioning System",
    discipline: "Brand Strategy",
    href: "/services/brand-positioning",
    keyDeliverable: "Category Narrative, Executive Positioning, Identity",
    status: "Active",
  },
];

export default function AdminDashboardPage() {
  const [pageViews, setPageViews] = useState<number | null>(null);
  const [liveVisitors, setLiveVisitors] = useState<number>(0);
  const [lifetimeVisitors, setLifetimeVisitors] = useState<number>(0);

  const handleAnalyticsSummary = useCallback((data: AnalyticsSummary) => {
    setLiveVisitors(data.liveVisitors);
    setLifetimeVisitors(data.lifetimeVisitors);
    setPageViews(data.totalHits);
  }, []);

  const totalPageViews = pageViews ?? 0;

  const serviceCount = useMemo(
    () => FRAMECIPHER_REGISTRY.filter((s) => s.type === "Service").length,
    []
  );

  const pillarSegments = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of FRAMECIPHER_REGISTRY) {
      if (item.type !== "Service") continue;
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
    return { total, rows: [...counts.entries()].sort((a, b) => b[1] - a[1]) };
  }, []);

  const handleExportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Service Name,Strategic Pillar,Route,Key Deliverable,Status"]
        .concat(
          FRAMECIPHER_SERVICES.map(
            (s) => `"${s.name}","${s.discipline}","${s.href}","${s.keyDeliverable}","${s.status}"`
          )
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "framecipher_services_registry.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <AdminHeader
        title="Dashboard"
        subtitle="Frame Cipher visitor analytics and agency services overview"
        actions={
          <Button variant="secondary" size="sm" icon={Download} onClick={handleExportCSV}>
            Export CSV
          </Button>
        }
      />

      <PageContainer>
        {/* Top KPI Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Live visitors"
            value={liveVisitors}
            icon={Activity}
            hint="Active in last 5 minutes"
          />
          <StatCard
            label="Lifetime unique visitors"
            value={lifetimeVisitors.toLocaleString()}
            icon={Users}
            hint="Unique session IDs"
          />
          <StatCard
            label="Registry services"
            value={serviceCount}
            icon={TrendingUp}
            hint={`${pillarSegments.rows.length} strategic pillars`}
          />
          <StatCard
            label="Recorded page views"
            value={pageViews === null ? "—" : totalPageViews.toLocaleString()}
            icon={Zap}
            hint="Public pages tracked"
          />
        </div>

        {/* Real Firestore Telemetry & Charts */}
        <RealAnalyticsDashboard onSummary={handleAnalyticsSummary} />

        {/* Services table + Pillar distribution */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card padded={false} className="lg:col-span-8">
            <CardHeader
              title="Core agency services"
              description="High-velocity service hubs tracked in the registry"
              actions={
                <Button variant="secondary" size="sm" icon={Download} onClick={handleExportCSV}>
                  Export registry
                </Button>
              }
            />

            <div className="overflow-x-auto">
              <table className={tableClass}>
                <thead className={theadClass}>
                  <tr>
                    <th className={thClass}>Service engine</th>
                    <th className={thClass}>Pillar</th>
                    <th className={thClass}>Key deliverable</th>
                    <th className={`${thClass} text-right`}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {FRAMECIPHER_SERVICES.map((item) => (
                    <tr key={item.name} className={trClass}>
                      <td className={`${tdClass} whitespace-nowrap`}>
                        <Link
                          href={item.href}
                          target="_blank"
                          className="group inline-flex items-center gap-1.5 font-medium text-[#09090B] hover:text-[#7C3AED]"
                        >
                          <span className="max-w-[230px] truncate">{item.name}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#7C3AED]" />
                        </Link>
                      </td>
                      <td className={`${tdClass} whitespace-nowrap`}>
                        <Badge tone="accent">{item.discipline}</Badge>
                      </td>
                      <td className={`${tdClass} whitespace-nowrap text-[13px] text-[#71717A]`}>
                        {item.keyDeliverable}
                      </td>
                      <td className={`${tdClass} whitespace-nowrap text-right`}>
                        <Badge tone="success" dot>
                          {item.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card padded={false} className="flex flex-col lg:col-span-4">
            <CardHeader
              title="Pillar distribution"
              description={`${pillarSegments.total} services across ${pillarSegments.rows.length} disciplines`}
            />

            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="my-4 flex items-center justify-center">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                    {(() => {
                      const circumference = 2 * Math.PI * 36;
                      let offset = 0;
                      return pillarSegments.rows.map(([pillar, count], index) => {
                        const share = pillarSegments.total > 0 ? count / pillarSegments.total : 0;
                        const dash = share * circumference;
                        const circle = (
                          <circle
                            key={pillar}
                            cx="50"
                            cy="50"
                            r="36"
                            fill="transparent"
                            stroke={PILLAR_COLORS[index % PILLAR_COLORS.length]}
                            strokeWidth="14"
                            strokeDasharray={`${dash} ${circumference - dash}`}
                            strokeDashoffset={-offset}
                          />
                        );
                        offset += dash;
                        return circle;
                      });
                    })()}
                  </svg>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="adm-num text-2xl font-semibold tracking-tight text-[#09090B]">
                      {pillarSegments.total}
                    </span>
                    <span className="text-xs text-[#71717A]">Services</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#F4F4F5] pt-4 text-[13px]">
                {pillarSegments.rows.map(([pillar, count], index) => (
                  <div key={pillar} className="flex min-w-0 items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: PILLAR_COLORS[index % PILLAR_COLORS.length] }}
                      />
                      <span className="truncate font-medium text-[#3F3F46]">{pillar}</span>
                    </span>
                    <span className="adm-num shrink-0 text-xs text-[#71717A]">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </PageContainer>
    </div>
  );
}
