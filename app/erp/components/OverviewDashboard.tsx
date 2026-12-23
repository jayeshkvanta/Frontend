"use client";

import { useMemo } from "react";
import type { Ticket } from "../types";
import type { ReportsData } from "../api";
import { STATUS_COLORS, STATUS_ORDER } from "../constants";
import { formatTicketStatusLabel } from "../utils";
import { DonutChart, HBarChart, LineChart, VBarChart, type BarRow, type LinePoint } from "./reportCharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const pad = (n: number) => String(n).padStart(2, "0");
const ymdOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function toYmd(v?: string): string {
  const s = String(v || "").trim();
  if (!s) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? "" : ymdOf(d);
}
const days = (a: string, b: string) => Math.round((new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) / 86400000);
const fmt = (n: number) => n.toLocaleString("en-IN");
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const label = (s: string) => {
  const t = formatTicketStatusLabel(s).toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

const BUCKETS = [
  { label: "Within 7 days", max: 7 },
  { label: "8–15 days", max: 15 },
  { label: "16–30 days", max: 30 },
  { label: "31–60 days", max: 60 },
  { label: "More than 60 days", max: Infinity },
];

export default function OverviewDashboard({
  tickets,
  data,
  loading,
  error,
}: {
  tickets: Ticket[];
  data: ReportsData | null;
  loading: boolean;
  error: string;
}) {
  const today = ymdOf(new Date());

  const view = useMemo(() => {
    const total = data?.totalTickets ?? tickets.length;
    const closed = data?.closedTickets ?? tickets.filter((t) => t.status === "CLOSED").length;

    // Status: backend counts when present, otherwise the loaded tickets.
    const statusCount = (s: string) =>
      data?.statusBreakdown && Object.keys(data.statusBreakdown).length
        ? data.statusBreakdown[s] || 0
        : tickets.filter((t) => t.status === s).length;
    const status = STATUS_ORDER.map((s) => ({ label: label(s), value: statusCount(s), color: STATUS_COLORS[s] }));

    const warranty = data?.warranty || {
      inWarranty: tickets.filter((t) => t.warrantyStatus).length,
      outOfWarranty: tickets.filter((t) => !t.warrantyStatus).length,
    };

    const slaSrc = data?.slaBreakdown && Object.keys(data.slaBreakdown).length ? data.slaBreakdown : null;
    const sla = slaSrc
      ? { ok: slaSrc.OK || 0, warn: slaSrc.WARNING || 0, breached: slaSrc.BREACHED || 0 }
      : {
          ok: tickets.filter((t) => t.slaStatus === "MET").length,
          warn: tickets.filter((t) => t.slaStatus === "AT_RISK").length,
          breached: tickets.filter((t) => t.slaStatus === "BREACHED").length,
        };

    const pri = { LOW: 0, MEDIUM: 0, HIGH: 0 } as Record<string, number>;
    if (data?.priorityBreakdown?.length) for (const p of data.priorityBreakdown) pri[String(p.priority).toUpperCase()] = p.count;
    else for (const t of tickets) pri[t.priority] = (pri[t.priority] || 0) + 1;

    // Last 12 months: received vs closed.
    const now = new Date();
    const keys: string[] = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      keys.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`);
    }
    const rec = new Map(keys.map((k) => [k, 0]));
    const clo = new Map(keys.map((k) => [k, 0]));
    for (const t of tickets) {
      const c = toYmd(t.createdAt).slice(0, 7);
      if (rec.has(c)) rec.set(c, rec.get(c)! + 1);
      const z = toYmd(t.closedDate).slice(0, 7);
      if (clo.has(z)) clo.set(z, clo.get(z)! + 1);
    }
    const monthly: LinePoint[] = keys.map((k) => ({
      label: `${MONTHS[Number(k.slice(5, 7)) - 1]} ${k.slice(2, 4)}`,
      values: { received: rec.get(k) || 0, closed: clo.get(k) || 0 },
    }));
    // Last 30 days, day by day: received, dispatched, closed.
    const dayKeys: string[] = [];
    for (let i = 29; i >= 0; i--) dayKeys.push(ymdOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)));
    const dRec = new Map(dayKeys.map((k) => [k, 0]));
    const dDis = new Map(dayKeys.map((k) => [k, 0]));
    const dClo = new Map(dayKeys.map((k) => [k, 0]));
    const bump = (m: Map<string, number>, k: string) => {
      if (m.has(k)) m.set(k, m.get(k)! + 1);
    };
    for (const t of tickets) {
      bump(dRec, toYmd(t.createdAt));
      bump(dDis, toYmd(t.dispatchedDate));
      bump(dClo, toYmd(t.closedDate));
    }
    const daily: LinePoint[] = dayKeys.map((k) => ({
      label: `${Number(k.slice(8, 10))} ${MONTHS[Number(k.slice(5, 7)) - 1]}`,
      values: { received: dRec.get(k) || 0, dispatched: dDis.get(k) || 0, closed: dClo.get(k) || 0 },
    }));
    const dailyTotals = {
      received: daily.reduce((a, p) => a + p.values.received, 0),
      dispatched: daily.reduce((a, p) => a + p.values.dispatched, 0),
      closed: daily.reduce((a, p) => a + p.values.closed, 0),
    };

    const thisMonth = monthly[monthly.length - 1].values.received;
    const lastMonth = monthly[monthly.length - 2].values.received;

    // Top makes.
    const makeMap = new Map<string, number>();
    for (const t of tickets) {
      const m = String(t.inverterMake || "").trim() || "Unknown";
      makeMap.set(m, (makeMap.get(m) || 0) + 1);
    }
    const makes: BarRow[] = [...makeMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([k, v]) => ({ label: k, values: { n: v } }));

    // How long closed tickets took, received → closed.
    const res = BUCKETS.map(() => 0);
    for (const t of tickets) {
      const a = toYmd(t.createdAt);
      const b = toYmd(t.closedDate);
      if (t.status !== "CLOSED" || !a || !b) continue;
      const d = days(a, b);
      if (d >= 0) res[BUCKETS.findIndex((x) => d <= x.max)]++;
    }
    const resolution: BarRow[] = BUCKETS.map((b, i) => ({ label: b.label, values: { n: res[i] } }));

    const onsite = tickets.filter((t) => t.serviceType === "ONSITE").length;
    const notDispatched = ["CREATED", "PICKUP_SCHEDULED", "IN_TRANSIT", "UNDER_REPAIRED", "UNDER_DISPATCH"].reduce((a, s) => a + statusCount(s), 0);
    const slaTotal = sla.ok + sla.warn + sla.breached;
    const avgDays = data?.avgResolutionHours != null ? Math.round((data.avgResolutionHours / 24) * 10) / 10 : null;

    return { total, closed, status, warranty, sla, slaTotal, pri, monthly, daily, dailyTotals, thisMonth, lastMonth, makes, resolution, onsite, notDispatched, avgDays };
  }, [tickets, data]);

  const open = Math.max(0, view.total - view.closed);
  const change = view.lastMonth ? Math.round(((view.thisMonth - view.lastMonth) / view.lastMonth) * 100) : null;

  const kpis = [
    { label: "Total tickets", value: fmt(view.total), sub: `${fmt(view.thisMonth)} received this month`, color: "#0d9488" },
    { label: "Open tickets", value: fmt(open), sub: `${pct(open, view.total)}% of all tickets`, color: "#f59e0b" },
    { label: "Not yet dispatched", value: fmt(view.notDispatched), sub: "Still with us / in transit", color: "#0ea5e9" },
    { label: "Closed tickets", value: fmt(view.closed), sub: `${pct(view.closed, view.total)}% completed`, color: "#64748b" },
    { label: "Avg. resolution", value: view.avgDays == null ? "—" : `${view.avgDays} days`, sub: "Closed tickets, start to close", color: "#7c3aed" },
    { label: "SLA on track", value: `${pct(view.sla.ok, view.slaTotal)}%`, sub: `${fmt(view.sla.breached)} breached`, color: "#16a34a" },
  ];

  return (
    <div className="arp">
      {error ? <div className="arp-error">Could not load some report numbers: {error}. Showing figures from the loaded tickets.</div> : null}

      <div className="arp-kpis">
        {kpis.map((k) => (
          <div key={k.label} className="arp-kpi">
            <span className="arp-kpi-bar" style={{ background: k.color }} />
            <div className="arp-kpi-label">{k.label}</div>
            <div className="arp-kpi-value">{loading && !tickets.length ? "…" : k.value}</div>
            <div className="arp-kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="table-card arp-chart">
        <div className="table-header">
          <div className="table-title">Tickets per month</div>
          <div className="arp-chart-note">
            Last 12 months · received vs closed
            {change !== null ? ` · this month ${change >= 0 ? "+" : ""}${change}% vs last month` : ""}
          </div>
        </div>
        <div className="arp-chart-body">
          <VBarChart
            title="Tickets per month"
            points={view.monthly}
            series={[
              { key: "received", label: "Received", color: "#0d9488" },
              { key: "closed", label: "Closed", color: "#94a3b8" },
            ]}
          />
        </div>
      </div>

      <div className="table-card arp-chart">
        <div className="table-header">
          <div className="table-title">Last 30 days, day by day</div>
          <div className="arp-chart-note">
            {fmt(view.dailyTotals.received)} received · {fmt(view.dailyTotals.dispatched)} dispatched · {fmt(view.dailyTotals.closed)} closed
          </div>
        </div>
        <div className="arp-chart-body">
          <LineChart
            title="Last 30 days, day by day"
            width={1100}
            points={view.daily}
            series={[
              { key: "received", label: "Received", color: "#0d9488" },
              { key: "dispatched", label: "Dispatched", color: "#0ea5e9" },
              { key: "closed", label: "Closed", color: "#94a3b8" },
            ]}
          />
        </div>
      </div>

      <div className="arp-charts">
        <div className="table-card arp-chart">
          <div className="table-header"><div className="table-title">Where tickets are now</div></div>
          <div className="arp-chart-body"><DonutChart title="Where tickets are now" slices={view.status} /></div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header"><div className="table-title">SLA status</div></div>
          <div className="arp-chart-body">
            <DonutChart
              title="SLA status"
              slices={[
                { label: "On track", value: view.sla.ok, color: "#16a34a" },
                { label: "At risk", value: view.sla.warn, color: "#d97706" },
                { label: "Breached", value: view.sla.breached, color: "#dc2626" },
              ]}
            />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header"><div className="table-title">Warranty</div></div>
          <div className="arp-chart-body">
            <DonutChart
              title="Warranty"
              slices={[
                { label: "In warranty", value: view.warranty.inWarranty, color: "#16a34a" },
                { label: "Out of warranty", value: view.warranty.outOfWarranty, color: "#dc2626" },
              ]}
            />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header"><div className="table-title">Priority</div></div>
          <div className="arp-chart-body">
            <DonutChart
              title="Priority"
              slices={[
                { label: "High", value: view.pri.HIGH || 0, color: "#dc2626" },
                { label: "Medium", value: view.pri.MEDIUM || 0, color: "#d97706" },
                { label: "Low", value: view.pri.LOW || 0, color: "#16a34a" },
              ]}
            />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header">
            <div className="table-title">Top 10 inverter makes</div>
            <div className="arp-chart-note">All tickets</div>
          </div>
          <div className="arp-chart-body">
            <HBarChart title="Top 10 inverter makes" rows={view.makes} series={[{ key: "n", label: "Tickets", color: "#0d9488" }]} labelWidth={170} />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header">
            <div className="table-title">How long closing takes</div>
            <div className="arp-chart-note">Closed tickets, received to closed</div>
          </div>
          <div className="arp-chart-body">
            <HBarChart title="How long closing takes" rows={view.resolution} series={[{ key: "n", label: "Tickets", color: "#7c3aed" }]} labelWidth={150} />
          </div>
        </div>
      </div>

      <div className="arp-foot-note">
        {fmt(view.onsite)} on-site and {fmt(Math.max(0, tickets.length - view.onsite))} workshop tickets loaded · figures as of {today}
        {loading ? " · refreshing…" : ""}
      </div>
    </div>
  );
}
