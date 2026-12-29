"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  getServerAnalyticsSummary,
  summarizeAnalyticsHits,
  watchFirestoreAnalyticsHits,
  type AnalyticsSummary,
  type PageHit,
} from "@/lib/analytics/firestore-analytics";
import {
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Users,
  RefreshCw,
  TrendingUp,
  Activity,
  AlertTriangle,
  Compass,
  Eye,
  ExternalLink,
} from "lucide-react";
import {
  Card,
  CardHeader,
  Badge,
  Tabs,
  Button,
  EmptyState,
  cx,
} from "@/components/admin/ui";

const DEVICE_ICONS: Record<string, React.ReactNode> = {
  Desktop: <Monitor className="h-4 w-4 text-[#7C3AED]" />,
  Mobile: <Smartphone className="h-4 w-4 text-[#7C3AED]" />,
  Tablet: <Tablet className="h-4 w-4 text-[#7C3AED]" />,
};

type Range = "7d" | "28d" | "3m";
type AnalyticsData =
  | { hits: PageHit[]; receivedAt: number }
  | { fallback: AnalyticsSummary };

function MiniBarChart({
  data,
  labels,
  maxVal,
  color,
  unit,
}: {
  data: number[];
  labels: string[];
  maxVal: number;
  color: string;
  unit: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const w = 640;
  const h = 160;
  const padTop = 14;
  const padBottom = 10;
  const padLeft = 36;
  const padRight = 8;
  const plotW = w - padLeft - padRight;
  const plotH = h - padTop - padBottom;
  const barSlot = plotW / Math.max(data.length, 1);
  const gridTicks = [0, 0.5, 1];

  return (
    <div className="relative">
      {hovered !== null && data[hovered] !== undefined && (
        <div className="pointer-events-none absolute right-2 top-0 z-10 rounded-lg border border-[#E4E4E7] bg-[#09090B] px-2.5 py-1.5 text-xs text-white shadow-[0_8px_20px_-6px_rgba(9,9,11,0.3)]">
          <div className="text-[11px] text-zinc-400">{labels[hovered]}</div>
          <div className="adm-num font-semibold">
            {data[hovered].toLocaleString()} {unit}
          </div>
        </div>
      )}
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-40 w-full"
        onMouseLeave={() => setHovered(null)}
      >
        {gridTicks.map((t) => {
          const y = padTop + plotH * (1 - t);
          const tickVal = Math.round(maxVal * t);
          return (
            <g key={t}>
              <line
                x1={padLeft}
                x2={w - padRight}
                y1={y}
                y2={y}
                stroke={t === 0 ? "#E4E4E7" : "#F4F4F5"}
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#71717A"
              >
                {tickVal}
              </text>
            </g>
          );
        })}

        {data.map((val, i) => {
          const barH = maxVal > 0 ? Math.max((val / maxVal) * plotH, val > 0 ? 3 : 0) : 0;
          const slotW = Math.max(barSlot - 4, 2);
          const x = padLeft + i * barSlot + (barSlot - slotW) / 2;
          const y = padTop + plotH - barH;
          const isHovered = hovered === i;
          return (
            <g key={i} onMouseEnter={() => setHovered(i)} className="cursor-pointer">
              <rect
                x={padLeft + i * barSlot}
                y={padTop}
                width={barSlot}
                height={plotH}
                fill="transparent"
              />
              <rect
                x={x}
                y={y}
                width={slotW}
                height={barH}
                rx="4"
                fill={color}
                opacity={hovered === null ? 0.88 : isHovered ? 1 : 0.4}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function RealAnalyticsDashboard({
  onSummary,
}: {
  onSummary?: (summary: AnalyticsSummary) => void;
} = {}) {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [refreshCount, setRefreshCount] = useState(0);
  const [range, setRange] = useState<Range>("28d");
  const [activeTab, setActiveTab] = useState<"overview" | "countries" | "browsers" | "pages">("overview");

  useEffect(() => {
    let disposed = false;
    const connectionTimeout = setTimeout(() => {
      setData({
        fallback: {
          ...summarizeAnalyticsHits([], 90, Date.now()),
          source: "unavailable",
          sourceError: "Timed out connecting to Firestore.",
        },
      });
    }, 15_000);
    const stop = watchFirestoreAnalyticsHits(
      (hits) => {
        clearTimeout(connectionTimeout);
        const receivedAt = Date.now();
        setData({ hits, receivedAt });
        setNow(receivedAt);
      },
      async (error) => {
        const fallback = await getServerAnalyticsSummary(90);
        if (disposed) return;
        clearTimeout(connectionTimeout);
        const sourceError =
          fallback.sourceError ||
          (fallback.source === "unavailable" && error instanceof Error ? error.message : null);
        setData({ fallback: { ...fallback, sourceError } });
      }
    );
    return () => {
      disposed = true;
      clearTimeout(connectionTimeout);
      stop();
    };
  }, [refreshCount]);

  useEffect(() => {
    // Age visitors out of the live window locally, even when no new hits arrive.
    const interval = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(interval);
  }, []);

  const fullSummary = useMemo(() => {
    if (!data) return null;
    if ("fallback" in data) return data.fallback;
    return {
      ...summarizeAnalyticsHits(data.hits, 90, now),
      lastUpdated: new Date(data.receivedAt).toISOString(),
    };
  }, [data, now]);

  useEffect(() => {
    if (fullSummary && onSummary) {
      onSummary({ ...fullSummary, dailyCounts: fullSummary.dailyCounts.slice(-28) });
    }
  }, [fullSummary, onSummary]);

  if (!fullSummary) {
    return (
      <Card className="flex flex-col items-center justify-center gap-3 py-12">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#7C3AED] border-t-transparent" />
        <p className="text-sm font-medium text-[#71717A]">Connecting to live analytics...</p>
      </Card>
    );
  }

  const days = range === "7d" ? 7 : range === "3m" ? 90 : 28;
  const summary = { ...fullSummary, dailyCounts: fullSummary.dailyCounts.slice(-days) };
  const lastUpdated = new Date(summary.lastUpdated);
  const displayDays = summary.dailyCounts;
  const maxVisitors = Math.max(...displayDays.map((d) => d.visitors), 1);
  const maxPageViews = Math.max(...displayDays.map((d) => d.pageViews ?? 0), 1);

  const rangeTabs: Array<{ id: Range; label: string }> = [
    { id: "7d", label: "7 days" },
    { id: "28d", label: "28 days" },
    { id: "3m", label: "3 months" },
  ];

  const breakdownTabs: Array<{
    id: "overview" | "countries" | "browsers" | "pages";
    label: string;
    count?: number;
  }> = [
    { id: "overview", label: "Devices & OS" },
    { id: "countries", label: "Countries", count: summary.countries.length },
    { id: "browsers", label: "Browsers", count: summary.browsers.length },
    { id: "pages", label: "Top pages", count: summary.topPages.length },
  ];

  return (
    <div className="space-y-6">
      {/* Analytics header & snapshot KPIs */}
      <Card padded={false}>
        <CardHeader
          icon={Activity}
          title={
            <span className="flex flex-wrap items-center gap-2">
              <span>Live visitor analytics</span>
              <Badge tone="success" dot>
                {summary.liveVisitors} active now
              </Badge>
              <Badge tone={summary.source === "firestore" ? "accent" : "warning"}>
                {summary.source === "firestore" ? "Firestore connected" : "Read unavailable"}
              </Badge>
            </span>
          }
          description={`Sessions and page views by device, browser, and country · Updated ${lastUpdated.toLocaleTimeString()}`}
          actions={
            <>
              <Tabs tabs={rangeTabs} value={range} onChange={setRange as (id: string) => void} />
              <Button
                variant="secondary"
                size="sm"
                icon={RefreshCw}
                onClick={() => {
                  setData(null);
                  setRefreshCount((current) => current + 1);
                }}
              >
                Refresh
              </Button>
            </>
          }
        />

        <div className="space-y-4 p-5">
          {/* Honest empty / error state */}
          {(!summary.hasData || summary.source !== "firestore") && (
            <div className="flex items-start gap-2.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-sm text-[#92400E]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
              <div className="leading-relaxed">
                <span className="font-semibold text-[#78350F]">
                  {summary.source === "firestore"
                    ? "No visits recorded yet. "
                    : "Analytics data is unavailable. "}
                </span>
                {summary.sourceError
                  ? `Reason: ${summary.sourceError} `
                  : summary.source === "firestore"
                    ? "Open a public page and refresh. If this stays empty, confirm analytics writes are allowed by Firestore rules. "
                    : "Check administrator sign-in and Firestore read permissions. "}
                <span className="text-[#92400E]/90">
                  The status badge confirms read access only.
                </span>
              </div>
            </div>
          )}

          {summary.source === "firestore" && summary.hasData && (
            <p className="text-xs text-[#71717A]">
              Tracking since {new Date(summary.collectedFrom || Date.now()).toLocaleString()} ·{" "}
              <span className="adm-num font-medium text-[#3F3F46]">
                {summary.totalHits.toLocaleString()}
              </span>{" "}
              recorded hits
            </p>
          )}

          {/* Secondary KPI row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-3.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" />
                <span className="truncate">Live active</span>
              </div>
              <div className="adm-num mt-1.5 text-2xl font-semibold tracking-tight text-[#14532D]">
                {summary.liveVisitors}
              </div>
              <div className="mt-0.5 text-xs text-[#15803D]">Last 5 minutes</div>
            </div>

            <div className="rounded-lg border border-[#DDD6FE] bg-[#F5F3FF] p-3.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#6D28D9]">
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Lifetime visits</span>
              </div>
              <div className="adm-num mt-1.5 text-2xl font-semibold tracking-tight text-[#4C1D95]">
                {summary.lifetimeVisitors.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-[#6D28D9]">Unique sessions</div>
            </div>

            <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#71717A]">
                <Activity className="h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                <span className="truncate">Today visits</span>
              </div>
              <div className="adm-num mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B]">
                {summary.todayVisitors.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-[#71717A]">Unique today</div>
            </div>

            <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#71717A]">
                <Eye className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                <span className="truncate">Page views</span>
              </div>
              <div className="adm-num mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B]">
                {summary.totalHits.toLocaleString()}
              </div>
              <div className="mt-0.5 text-xs text-[#71717A]">Recorded hits</div>
            </div>

            <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#71717A]">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                <span className="truncate">Countries</span>
              </div>
              <div className="adm-num mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B]">
                {summary.countries.length}
              </div>
              <div className="mt-0.5 text-xs text-[#71717A]">Global reach</div>
            </div>

            <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#71717A]">
                <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                <span className="truncate">Pages tracked</span>
              </div>
              <div className="adm-num mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B]">
                {summary.topPages.length}
              </div>
              <div className="mt-0.5 text-xs text-[#71717A]">Paths with hits</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card padded={false}>
          <CardHeader
            title="Daily visitors"
            description="Unique visitor sessions per day"
          />
          <div className="p-5">
            <MiniBarChart
              data={displayDays.map((d) => d.visitors)}
              labels={displayDays.map((d) => d.date)}
              maxVal={maxVisitors}
              color="#7C3AED"
              unit="visitors"
            />
            <div className="mt-2 flex justify-between text-xs text-[#71717A]">
              <span>{displayDays[0]?.date}</span>
              <span>{displayDays[Math.floor(displayDays.length / 2)]?.date}</span>
              <span>{displayDays[displayDays.length - 1]?.date}</span>
            </div>
          </div>
        </Card>

        <Card padded={false}>
          <CardHeader
            title="Daily page views"
            description="Recorded public page visits per day"
          />
          <div className="p-5">
            <MiniBarChart
              data={displayDays.map((d) => d.pageViews ?? 0)}
              labels={displayDays.map((d) => d.date)}
              maxVal={maxPageViews}
              color="#10B981"
              unit="views"
            />
            <div className="mt-2 flex justify-between text-xs text-[#71717A]">
              <span>{displayDays[0]?.date}</span>
              <span>{displayDays[Math.floor(displayDays.length / 2)]?.date}</span>
              <span>{displayDays[displayDays.length - 1]?.date}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Breakdown tabs */}
      <Card padded={false}>
        <div className="flex flex-col gap-3 border-b border-[#F4F4F5] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-[15px] font-semibold tracking-tight text-[#09090B]">
            Audience breakdown
          </h3>
          <div className="overflow-x-auto">
            <Tabs tabs={breakdownTabs} value={activeTab} onChange={setActiveTab as (id: string) => void} />
          </div>
        </div>

        <div className="p-5">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h4 className="mb-3.5 text-[13px] font-medium text-[#71717A]">Device types</h4>
                {summary.devices.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#71717A]">No device data yet</p>
                ) : (
                  <div className="space-y-3.5">
                    {summary.devices.map((d) => (
                      <div key={d.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 font-medium text-[#09090B]">
                            {DEVICE_ICONS[d.name] || <Monitor className="h-4 w-4 text-[#7C3AED]" />}
                            {d.name}
                          </span>
                          <span className="adm-num text-[13px] font-medium text-[#3F3F46]">
                            {d.count} <span className="text-[#71717A]">({d.percentage}%)</span>
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#F4F4F5]">
                          <div
                            className="h-full rounded-full transition-colors"
                            style={{ width: `${d.percentage}%`, backgroundColor: d.color || "#7C3AED" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="mb-3.5 text-[13px] font-medium text-[#71717A]">Operating systems</h4>
                {summary.operatingSystems.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#71717A]">No OS data yet</p>
                ) : (
                  <div className="space-y-3.5">
                    {summary.operatingSystems.slice(0, 5).map((os) => (
                      <div key={os.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="font-medium text-[#09090B]">{os.name}</span>
                          <span className="adm-num text-[13px] font-medium text-[#3F3F46]">
                            {os.count} <span className="text-[#71717A]">({os.percentage}%)</span>
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#F4F4F5]">
                          <div
                            className="h-full rounded-full bg-[#7C3AED]"
                            style={{ width: `${os.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "countries" && (
            <div>
              {summary.countries.length === 0 ? (
                <EmptyState
                  icon={Globe}
                  title="No country data yet"
                  description="Visitor locations will appear here as soon as sessions are recorded."
                />
              ) : (
                <div className="space-y-3">
                  {summary.countries.slice(0, 10).map((c) => (
                    <div key={c.country} className="flex items-center gap-3">
                      <span className="w-7 text-center text-lg" aria-hidden="true">
                        {c.flag}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="truncate font-medium text-[#09090B]">{c.country}</span>
                          <span className="adm-num shrink-0 text-[13px] font-medium text-[#3F3F46]">
                            {c.visitors} <span className="text-[#71717A]">({c.percentage}%)</span>
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#F4F4F5]">
                          <div
                            className="h-full rounded-full bg-[#7C3AED]"
                            style={{ width: `${c.percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "browsers" && (
            <div>
              {summary.browsers.length === 0 ? (
                <EmptyState
                  icon={Compass}
                  title="No browser data yet"
                  description="Browser breakdown will appear once visitors load public pages."
                />
              ) : (
                <div className="space-y-3.5">
                  {summary.browsers.map((b) => (
                    <div key={b.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-medium text-[#09090B]">
                          <Compass className="h-4 w-4 text-[#7C3AED]" />
                          {b.name}
                        </span>
                        <span className="adm-num text-[13px] font-medium text-[#3F3F46]">
                          {b.count} <span className="text-[#71717A]">({b.percentage}%)</span>
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#F4F4F5]">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${b.percentage}%`, backgroundColor: b.color || "#7C3AED" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "pages" && (
            <div>
              {summary.topPages.length === 0 ? (
                <EmptyState
                  icon={TrendingUp}
                  title="No page data yet"
                  description="Top visited URLs will populate here automatically."
                />
              ) : (
                <div className="divide-y divide-[#F4F4F5]">
                  {summary.topPages.map((p, idx) => (
                    <div key={p.path} className="flex items-center gap-3 py-2.5 text-sm">
                      <span className="adm-num w-6 text-right text-xs font-medium text-[#71717A]">
                        {idx + 1}
                      </span>
                      <a
                        href={p.path}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex min-w-0 flex-1 items-center gap-1.5 font-mono text-[13px] font-medium text-[#6D28D9] hover:text-[#5B21B6] hover:underline"
                      >
                        <span className="truncate">{p.path}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                      <span className="adm-num shrink-0 text-[13px] font-semibold text-[#09090B]">
                        {p.count} <span className="font-normal text-[#71717A]">visits</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Recent hits live feed */}
      {summary.recentHits.length > 0 && (
        <Card padded={false}>
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                <span>Live visitor feed</span>
              </span>
            }
            description={`Last ${Math.min(summary.recentHits.length, 10)} recorded hits`}
          />
          <div className="divide-y divide-[#F4F4F5]">
            {summary.recentHits.slice(0, 10).map((hit, i) => (
              <div
                key={i}
                className={cx("flex items-center gap-3 px-5 py-3 text-sm transition-colors hover:bg-[#FAFAFA]")}
              >
                <span className="w-6 text-center text-base" aria-hidden="true">
                  {hit.flag || ""}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-[13px] font-medium text-[#09090B]">
                    {hit.path}
                  </span>
                  <span className="block truncate text-xs text-[#71717A]">
                    {hit.country} · {hit.browser} · {hit.device} · {hit.os}
                  </span>
                </div>
                {hit.isCalculation && (
                  <Badge tone="success">Inquiry / Lead</Badge>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
