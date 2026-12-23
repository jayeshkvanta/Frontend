"use client";

import { useMemo, useRef, useState } from "react";
import type { Ticket, TicketStatus } from "../types";
import { STATUS_COLORS, STATUS_ORDER } from "../constants";
import { formatTicketStatusLabel } from "../utils";
import { DonutChart, HBarChart, LineChart, svgToPngBase64, type BarRow, type LinePoint, type Series, Pager, usePaged } from "./reportCharts";

/* ───────────────────────── definitions ───────────────────────── */

/** Statuses before the unit leaves the workshop. */
const PENDING: TicketStatus[] = ["CREATED", "PICKUP_SCHEDULED", "IN_TRANSIT", "UNDER_REPAIRED", "UNDER_DISPATCH"];
/** Statuses once the unit has been sent back. */
const SENT: TicketStatus[] = ["DISPATCHED", "INSTALLATION_DONE", "CLOSED"];

type View = "summary" | "pending" | "dispatched" | "model";
type DateBasis = "received" | "underDispatch" | "dispatched";
type Period = "all" | "thisMonth" | "lastMonth" | "last3" | "last6" | "thisYear" | "month" | "custom";

const VIEWS: Array<{ id: View; label: string; hint: string }> = [
  { id: "summary", label: "Full system summary", hint: "Every ticket, all statuses" },
  { id: "pending", label: "Not yet dispatched (status wise)", hint: "Received, in transit, under repair, under dispatch" },
  { id: "dispatched", label: "Dispatched (status wise)", hint: "Dispatched, installation done, closed" },
  { id: "model", label: "Model wise", hint: "Make and model breakdown" },
];

const BASIS_LABEL: Record<DateBasis, string> = {
  received: "Received date (ticket created)",
  underDispatch: "Under dispatch date",
  dispatched: "Dispatched date",
};

const DEFAULT_BASIS: Record<View, DateBasis> = {
  summary: "received",
  pending: "received",
  dispatched: "dispatched",
  model: "received",
};

const C_RECEIVED = "#0d9488";
const C_PENDING = "#f59e0b";
const C_DISPATCHED = "#16a34a";
const C_UNDER = "#0ea5e9";

const fmt = (n: number) => n.toLocaleString("en-IN");
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const statusLabel = (s: string) => {
  const t = formatTicketStatusLabel(s).toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/* ───────────────────────── date helpers ───────────────────────── */

const pad = (n: number) => String(n).padStart(2, "0");
const ymdOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function toYmd(v?: string): string {
  const s = String(v || "").trim();
  if (!s) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? "" : ymdOf(d);
}
const daysBetween = (a: string, b: string) =>
  Math.round((new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) / 86400000);
const monthKey = (ymd: string) => ymd.slice(0, 7);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthLabel = (key: string) => `${MONTHS[Number(key.slice(5, 7)) - 1]} ${key.slice(2, 4)}`;
const prettyDate = (ymd: string) => (ymd ? `${Number(ymd.slice(8, 10))} ${MONTHS[Number(ymd.slice(5, 7)) - 1]} ${ymd.slice(0, 4)}` : "");

function periodRange(p: Period, month: string, from: string, to: string): { from: string; to: string } | null {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const first = (yy: number, mm: number) => ymdOf(new Date(yy, mm, 1));
  const last = (yy: number, mm: number) => ymdOf(new Date(yy, mm + 1, 0));
  switch (p) {
    case "thisMonth":
      return { from: first(y, m), to: ymdOf(now) };
    case "lastMonth":
      return { from: first(y, m - 1), to: last(y, m - 1) };
    case "last3":
      return { from: first(y, m - 2), to: ymdOf(now) };
    case "last6":
      return { from: first(y, m - 5), to: ymdOf(now) };
    case "thisYear":
      return { from: first(y, 0), to: ymdOf(now) };
    case "month": {
      if (!/^\d{4}-\d{2}$/.test(month)) return null;
      const [yy, mm] = month.split("-").map(Number);
      return { from: first(yy, mm - 1), to: last(yy, mm - 1) };
    }
    case "custom":
      if (!from && !to) return null;
      return { from: from || "0000-01-01", to: to || "9999-12-31" };
    default:
      return null;
  }
}

/* ───────────────────────── row model ───────────────────────── */

type Row = {
  t: Ticket;
  status: TicketStatus;
  make: string;
  model: string;
  customer: string;
  received: string;
  underDispatch: string;
  dispatched: string;
  pending: boolean;
};

function toRow(t: Ticket): Row {
  const status = t.status;
  return {
    t,
    status,
    make: String(t.inverterMake || "").trim() || "Unknown make",
    model: String(t.inverterModel || "").trim() || "Unknown model",
    customer: String(t.customerCompany || t.customerName || t.customer || "").trim() || "Unknown",
    received: toYmd(t.createdAt),
    underDispatch: toYmd(t.underDispatchDate),
    dispatched: toYmd(t.dispatchedDate),
    pending: PENDING.includes(status),
  };
}

const AGE_BUCKETS = [
  { label: "0–7 days", max: 7 },
  { label: "8–15 days", max: 15 },
  { label: "16–30 days", max: 30 },
  { label: "31–60 days", max: 60 },
  { label: "61–90 days", max: 90 },
  { label: "More than 90 days", max: Infinity },
];
const bucketOf = (days: number) => AGE_BUCKETS.findIndex((b) => days <= b.max);

/* ───────────────────────── component ───────────────────────── */

export default function AdvancedReports({ tickets }: { tickets: Ticket[] }) {
  const [view, setView] = useState<View>("summary");
  const [basis, setBasis] = useState<DateBasis>("received");
  const [period, setPeriod] = useState<Period>("all");
  const [month, setMonth] = useState(() => ymdOf(new Date()).slice(0, 7));
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [warranty, setWarranty] = useState<"" | "in" | "out">("");
  const [serviceType, setServiceType] = useState<"" | "STANDARD" | "ONSITE">("");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const chartsRef = useRef<HTMLDivElement | null>(null);

  const allRows = useMemo(() => tickets.map(toRow), [tickets]);

  const makes = useMemo(() => [...new Set(allRows.map((r) => r.make))].sort((a, b) => a.localeCompare(b)), [allRows]);
  const models = useMemo(
    () => [...new Set(allRows.filter((r) => !make || r.make === make).map((r) => r.model))].sort((a, b) => a.localeCompare(b)),
    [allRows, make],
  );

  const range = periodRange(period, month, from, to);
  const today = ymdOf(new Date());

  // Every filter except the report type: used for the trend line, which compares received vs dispatched.
  const base = useMemo(
    () =>
      allRows.filter(
        (r) =>
          (!make || r.make === make) &&
          (!model || r.model === model) &&
          (!warranty || (warranty === "in" ? r.t.warrantyStatus : !r.t.warrantyStatus)) &&
          (!serviceType || (r.t.serviceType || "STANDARD") === serviceType),
      ),
    [allRows, make, model, warranty, serviceType],
  );

  const rows = useMemo(() => {
    const inView = (r: Row) => (view === "pending" ? r.pending : view === "dispatched" ? SENT.includes(r.status) : true);
    return base.filter((r) => {
      if (!inView(r)) return false;
      if (!range) return true;
      const d = basis === "received" ? r.received : basis === "underDispatch" ? r.underDispatch : r.dispatched;
      return !!d && d >= range.from && d <= range.to;
    });
  }, [base, view, range, basis]);

  /* ── numbers ── */
  const stats = useMemo(() => {
    const byStatus = new Map<TicketStatus, number>();
    for (const r of rows) byStatus.set(r.status, (byStatus.get(r.status) || 0) + 1);
    const count = (list: TicketStatus[]) => list.reduce((a, s) => a + (byStatus.get(s) || 0), 0);
    const pendingRows = rows.filter((r) => r.pending);
    const ages = pendingRows.filter((r) => r.received).map((r) => daysBetween(r.received, today));
    const turnaround = rows
      .filter((r) => r.received && r.dispatched && SENT.includes(r.status))
      .map((r) => daysBetween(r.received, r.dispatched))
      .filter((d) => d >= 0);
    return {
      total: rows.length,
      byStatus,
      pending: count(PENDING),
      underDispatch: byStatus.get("UNDER_DISPATCH") || 0,
      underRepair: byStatus.get("UNDER_REPAIRED") || 0,
      sent: count(SENT),
      closed: byStatus.get("CLOSED") || 0,
      inWarranty: rows.filter((r) => r.t.warrantyStatus).length,
      avgWaiting: ages.length ? Math.round(ages.reduce((a, b) => a + b, 0) / ages.length) : 0,
      oldestWaiting: ages.length ? Math.max(...ages) : 0,
      avgTurnaround: turnaround.length ? Math.round(turnaround.reduce((a, b) => a + b, 0) / turnaround.length) : 0,
    };
  }, [rows, today]);

  const statusRows = useMemo(() => {
    const list = view === "pending" ? PENDING : view === "dispatched" ? SENT : STATUS_ORDER;
    return list.map((s) => ({ status: s, label: statusLabel(s), count: stats.byStatus.get(s) || 0, color: STATUS_COLORS[s] }));
  }, [view, stats]);

  const modelRows = useMemo(() => {
    const m = new Map<string, { make: string; model: string; total: number; pending: number; underDispatch: number; sent: number; closed: number; inWarranty: number }>();
    for (const r of rows) {
      const k = `${r.make}\u0000${r.model}`;
      const e = m.get(k) || { make: r.make, model: r.model, total: 0, pending: 0, underDispatch: 0, sent: 0, closed: 0, inWarranty: 0 };
      e.total++;
      if (r.pending) e.pending++;
      if (r.status === "UNDER_DISPATCH") e.underDispatch++;
      if (SENT.includes(r.status)) e.sent++;
      if (r.status === "CLOSED") e.closed++;
      if (r.t.warrantyStatus) e.inWarranty++;
      m.set(k, e);
    }
    return [...m.values()].sort((a, b) => b.total - a.total || a.model.localeCompare(b.model));
  }, [rows]);

  const makeRows = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of rows) m.set(r.make, (m.get(r.make) || 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [rows]);

  /** Received vs dispatched over time (daily for short ranges, monthly otherwise). */
  const trend = useMemo(() => {
    const rec = base.map((r) => r.received).filter(Boolean);
    const dis = base.filter((r) => SENT.includes(r.status)).map((r) => r.dispatched).filter(Boolean);
    let lo = range?.from && range.from !== "0000-01-01" ? range.from : rec.concat(dis).sort()[0] || today;
    let hi = range?.to && range.to !== "9999-12-31" ? range.to : today;
    if (hi > today) hi = today;
    if (lo > hi) lo = hi;
    const daily = daysBetween(lo, hi) <= 62;
    const keys: string[] = [];
    if (daily) {
      for (let d = new Date(lo + "T00:00:00"); ymdOf(d) <= hi; d.setDate(d.getDate() + 1)) keys.push(ymdOf(d));
    } else {
      const d = new Date(lo.slice(0, 7) + "-01T00:00:00");
      while (ymdOf(d).slice(0, 7) <= hi.slice(0, 7)) {
        keys.push(ymdOf(d).slice(0, 7));
        d.setMonth(d.getMonth() + 1);
      }
    }
    const idx = new Map(keys.map((k, i) => [k, i]));
    const received = new Array(keys.length).fill(0);
    const dispatched = new Array(keys.length).fill(0);
    const keyOf = (ymd: string) => (daily ? ymd : monthKey(ymd));
    for (const d of rec) {
      const i = d >= lo && d <= hi ? idx.get(keyOf(d)) : undefined;
      if (i !== undefined) received[i] += 1;
    }
    for (const d of dis) {
      const i = d >= lo && d <= hi ? idx.get(keyOf(d)) : undefined;
      if (i !== undefined) dispatched[i] += 1;
    }
    const points: LinePoint[] = keys.map((k, i) => ({
      label: daily ? `${Number(k.slice(8, 10))} ${MONTHS[Number(k.slice(5, 7)) - 1]}` : monthLabel(k),
      values: { received: received[i], dispatched: dispatched[i] },
    }));
    return { points, daily, lo, hi };
  }, [base, range, today]);

  /** How long the not-yet-dispatched units have been with us. */
  const ageRows = useMemo<BarRow[]>(() => {
    const counts = AGE_BUCKETS.map(() => 0);
    for (const r of rows) if (r.pending && r.received) counts[bucketOf(daysBetween(r.received, today))]++;
    return AGE_BUCKETS.map((b, i) => ({ label: b.label, values: { n: counts[i] } }));
  }, [rows, today]);

  /** How long dispatched units took from receipt to dispatch. */
  const turnaroundRows = useMemo<BarRow[]>(() => {
    const counts = AGE_BUCKETS.map(() => 0);
    for (const r of rows) {
      if (!SENT.includes(r.status) || !r.received || !r.dispatched) continue;
      const d = daysBetween(r.received, r.dispatched);
      if (d >= 0) counts[bucketOf(d)]++;
    }
    return AGE_BUCKETS.map((b, i) => ({ label: b.label, values: { n: counts[i] } }));
  }, [rows]);

  const topModels: BarRow[] = modelRows.slice(0, 12).map((m) => ({
    label: m.model === "Unknown model" ? `${m.make} (no model)` : m.model,
    values: { pending: m.pending, sent: m.sent },
  }));
  const modelSeries: Series[] = [
    { key: "pending", label: "Not yet dispatched", color: C_PENDING },
    { key: "sent", label: "Dispatched", color: C_DISPATCHED },
  ];
  const trendSeries: Series[] = [
    { key: "received", label: "Received", color: C_RECEIVED },
    { key: "dispatched", label: "Dispatched", color: C_DISPATCHED },
  ];

  /* ── plain-language summary ── */
  const periodText = range
    ? `${prettyDate(range.from === "0000-01-01" ? trend.lo : range.from)} to ${prettyDate(range.to === "9999-12-31" ? today : range.to)}`
    : "all time";
  const filterText = [make && `make ${make}`, model && `model ${model}`, warranty && (warranty === "in" ? "in warranty" : "out of warranty"), serviceType && (serviceType === "ONSITE" ? "on-site tickets" : "workshop tickets")]
    .filter(Boolean)
    .join(", ");

  const insights: string[] = useMemo(() => {
    const out: string[] = [];
    const scope = `${periodText}${filterText ? ` (${filterText})` : ""}`;
    if (view === "pending") {
      out.push(`${fmt(stats.total)} units are not yet dispatched — ${scope}.`);
      out.push(`${fmt(stats.underDispatch)} are repaired and waiting for dispatch, and ${fmt(stats.underRepair)} are still in the workshop.`);
      if (stats.total) out.push(`On average they have been with us for ${stats.avgWaiting} days; the oldest has been waiting ${stats.oldestWaiting} days.`);
    } else if (view === "dispatched") {
      out.push(`${fmt(stats.total)} units were dispatched — ${scope}.`);
      out.push(`${fmt(stats.byStatus.get("DISPATCHED") || 0)} are on the way or delivered, ${fmt(stats.byStatus.get("INSTALLATION_DONE") || 0)} are installed and ${fmt(stats.closed)} tickets are closed.`);
      if (stats.avgTurnaround) out.push(`From receipt to dispatch took ${stats.avgTurnaround} days on average.`);
    } else {
      out.push(`${fmt(stats.total)} tickets — ${scope}.`);
      out.push(`${fmt(stats.sent)} (${pct(stats.sent, stats.total)}%) have been dispatched and ${fmt(stats.pending)} (${pct(stats.pending, stats.total)}%) are not yet dispatched, of which ${fmt(stats.underDispatch)} are ready and waiting for dispatch.`);
      if (modelRows[0]) out.push(`Most tickets are for ${modelRows[0].make} ${modelRows[0].model} (${fmt(modelRows[0].total)} tickets)${makeRows[0] ? `; the most common make is ${makeRows[0][0]} (${fmt(makeRows[0][1])})` : ""}.`);
    }
    if (stats.total) out.push(`${fmt(stats.inWarranty)} (${pct(stats.inWarranty, stats.total)}%) were in warranty when raised.`);
    return out;
  }, [view, stats, periodText, filterText, modelRows, makeRows]);

  const kpis = [
    { label: view === "pending" ? "Not yet dispatched" : view === "dispatched" ? "Dispatched units" : "Total tickets", value: stats.total, color: C_RECEIVED, sub: periodText },
    { label: "Not yet dispatched", value: stats.pending, color: C_PENDING, sub: `${pct(stats.pending, stats.total)}% of these tickets` },
    { label: "Ready, under dispatch", value: stats.underDispatch, color: C_UNDER, sub: "Repaired, waiting to be sent" },
    { label: "Dispatched", value: stats.sent, color: C_DISPATCHED, sub: `${pct(stats.sent, stats.total)}% of these tickets` },
    { label: "Closed", value: stats.closed, color: "#64748b", sub: "Fully completed" },
    {
      label: view === "dispatched" ? "Avg. days to dispatch" : "Avg. days waiting",
      value: view === "dispatched" ? stats.avgTurnaround : stats.avgWaiting,
      color: "#7c3aed",
      sub: view === "dispatched" ? "Received → dispatched" : "Units not yet dispatched",
    },
  ];

  /* ── Excel export ── */
  const exportExcel = async () => {
    setExporting(true);
    setExportError("");
    try {
      const ExcelJS = (await import("exceljs")).default;
      const wb = new ExcelJS.Workbook();
      wb.creator = "Sunce Renewables ERP";
      wb.created = new Date();
      const TEAL = "FF0D9488";
      const head = (ws: import("exceljs").Worksheet, rowNo: number) => {
        const r = ws.getRow(rowNo);
        r.eachCell((c) => {
          c.font = { bold: true, color: { argb: "FFFFFFFF" } };
          c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: TEAL } };
          c.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
          c.border = { bottom: { style: "thin", color: { argb: "FFCBD5E1" } } };
        });
        r.height = 22;
      };
      const table = (ws: import("exceljs").Worksheet, startRow: number, header: string[], data: (string | number)[][], pctCols: number[] = []) => {
        ws.getRow(startRow).values = header;
        head(ws, startRow);
        data.forEach((d, i) => {
          const r = ws.getRow(startRow + 1 + i);
          r.values = d;
          r.eachCell((c, col) => {
            c.border = { bottom: { style: "hair", color: { argb: "FFE2E8F0" } } };
            if (pctCols.includes(col)) c.numFmt = "0.0\"%\"";
            if (i % 2 === 1) c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF8FAFC" } };
          });
        });
        return startRow + data.length + 1;
      };
      const viewLabel = VIEWS.find((v) => v.id === view)?.label || "";

      // Summary sheet
      const s = wb.addWorksheet("Summary", { views: [{ showGridLines: false }] });
      s.columns = [{ width: 34 }, { width: 16 }, { width: 14 }, { width: 4 }];
      s.getCell("A1").value = "Sunce Renewables — Advanced Report";
      s.getCell("A1").font = { bold: true, size: 16, color: { argb: "FF1E3A8A" } };
      const meta: [string, string][] = [
        ["Report", viewLabel],
        ["Period", periodText],
        ["Date based on", BASIS_LABEL[basis]],
        ["Filters", filterText || "None"],
        ["Generated on", new Date().toLocaleString("en-IN")],
      ];
      meta.forEach(([k, v], i) => {
        s.getCell(`A${3 + i}`).value = k;
        s.getCell(`A${3 + i}`).font = { bold: true, color: { argb: "FF334155" } };
        s.getCell(`B${3 + i}`).value = v;
      });
      let r = 9;
      s.getCell(`A${r}`).value = "In short";
      s.getCell(`A${r}`).font = { bold: true, size: 13, color: { argb: "FF1E3A8A" } };
      insights.forEach((line, i) => {
        s.mergeCells(`A${r + 1 + i}:C${r + 1 + i}`);
        const c = s.getCell(`A${r + 1 + i}`);
        c.value = `• ${line}`;
        c.alignment = { wrapText: true, vertical: "top" };
        s.getRow(r + 1 + i).height = 30;
      });
      r += insights.length + 2;
      s.getCell(`A${r}`).value = "Key numbers";
      s.getCell(`A${r}`).font = { bold: true, size: 13, color: { argb: "FF1E3A8A" } };
      r = table(s, r + 1, ["Measure", "Value", "Note"], kpis.map((k) => [k.label, k.value, k.sub])) + 1;
      s.getCell(`A${r}`).value = "Status wise";
      s.getCell(`A${r}`).font = { bold: true, size: 13, color: { argb: "FF1E3A8A" } };
      r = table(
        s,
        r + 1,
        ["Status", "Tickets", "% of total"],
        [...statusRows.map((x) => [x.label, x.count, pct(x.count, stats.total)]), ["Total", stats.total, stats.total ? 100 : 0]],
        [3],
      );
      s.getRow(r - 1).font = { bold: true };

      // Charts, as pictures, to the right of the summary
      const svgs = chartsRef.current ? Array.from(chartsRef.current.querySelectorAll<SVGSVGElement>("svg[data-export]")) : [];
      let top = 0;
      for (const svg of svgs) {
        const title = svg.getAttribute("data-export") || "";
        const png = await svgToPngBase64(svg);
        const id = wb.addImage({ base64: png.base64, extension: "png" });
        const w = 560;
        const h = Math.round((png.height / png.width) * w);
        s.getCell(`E${Math.round(top / 20) + 1}`).value = title;
        s.getCell(`E${Math.round(top / 20) + 1}`).font = { bold: true, size: 12, color: { argb: "FF1E3A8A" } };
        s.addImage(id, { tl: { col: 4, row: Math.round(top / 20) + 1 }, ext: { width: w, height: h } });
        top += h + 50;
      }

      // Status wise
      const st = wb.addWorksheet("Status wise");
      st.columns = [{ width: 28 }, { width: 12 }, { width: 12 }];
      table(st, 1, ["Status", "Tickets", "% of total"], statusRows.map((x) => [x.label, x.count, pct(x.count, stats.total)]), [3]);

      // Model wise
      const mw = wb.addWorksheet("Model wise");
      mw.columns = [{ width: 20 }, { width: 30 }, { width: 10 }, { width: 18 }, { width: 16 }, { width: 12 }, { width: 10 }, { width: 14 }, { width: 14 }];
      table(
        mw,
        1,
        ["Make", "Model", "Tickets", "Not yet dispatched", "Under dispatch", "Dispatched", "Closed", "% dispatched", "In warranty"],
        modelRows.map((m) => [m.make, m.model, m.total, m.pending, m.underDispatch, m.sent, m.closed, pct(m.sent, m.total), m.inWarranty]),
        [8],
      );
      mw.autoFilter = { from: "A1", to: "I1" };
      mw.views = [{ state: "frozen", ySplit: 1 }];

      // Make wise
      const mk = wb.addWorksheet("Make wise");
      mk.columns = [{ width: 24 }, { width: 12 }, { width: 12 }];
      table(mk, 1, ["Make", "Tickets", "% of total"], makeRows.map(([k, v]) => [k, v, pct(v, stats.total)]), [3]);

      // Trend
      const tr = wb.addWorksheet("Trend");
      tr.columns = [{ width: 16 }, { width: 12 }, { width: 12 }];
      table(tr, 1, [trend.daily ? "Day" : "Month", "Received", "Dispatched"], trend.points.map((p) => [p.label, p.values.received, p.values.dispatched]));

      // Waiting time / turnaround
      const wt = wb.addWorksheet("Waiting time");
      wt.columns = [{ width: 22 }, { width: 22 }, { width: 22 }];
      table(
        wt,
        1,
        ["Days", "Not yet dispatched (waiting)", "Dispatched (time taken)"],
        AGE_BUCKETS.map((b, i) => [b.label, ageRows[i].values.n, turnaroundRows[i].values.n]),
      );

      // Every ticket in the selection
      const tk = wb.addWorksheet("Tickets");
      tk.columns = [
        { width: 16 }, { width: 28 }, { width: 18 }, { width: 26 }, { width: 12 }, { width: 20 }, { width: 18 },
        { width: 14 }, { width: 16 }, { width: 14 }, { width: 14 }, { width: 12 }, { width: 12 },
      ];
      table(
        tk,
        1,
        ["Ticket ID", "Customer", "Make", "Model", "Capacity", "Serial no.", "Status", "Received", "Under dispatch", "Dispatched", "Days waiting / taken", "Warranty", "Service type"],
        rows.map((x) => [
          x.t.ticketId,
          x.customer,
          x.make,
          x.model,
          x.t.capacity || "",
          x.t.serialNumber || "",
          statusLabel(x.status),
          x.received,
          x.underDispatch,
          x.dispatched,
          x.pending ? (x.received ? daysBetween(x.received, today) : "") : x.received && x.dispatched ? daysBetween(x.received, x.dispatched) : "",
          x.t.warrantyStatus ? "In warranty" : "Out of warranty",
          x.t.serviceType === "ONSITE" ? "On-site" : "Workshop",
        ]),
      );
      tk.autoFilter = { from: "A1", to: "M1" };
      tk.views = [{ state: "frozen", ySplit: 1 }];

      const buf = await wb.xlsx.writeBuffer();
      const url = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `Sunce-Report-${view}-${range ? `${range.from === "0000-01-01" ? "start" : range.from}-to-${range.to === "9999-12-31" ? today : range.to}` : `all-time-${today}`}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (e) {
      setExportError(e instanceof Error ? e.message : "Export failed");
    } finally {
      setExporting(false);
    }
  };

  const modelPage = usePaged(modelRows, 10);
  const pendingFocus = view === "pending";

  /* ── UI ── */
  return (
    <div className="arp">
      <div className="arp-filters table-card">
        <div className="arp-filter-grid">
          <label className="form-group">
            <span className="form-label">Report</span>
            <select
              className="form-select"
              value={view}
              onChange={(e) => {
                const v = e.target.value as View;
                setView(v);
                setBasis(DEFAULT_BASIS[v]);
              }}
            >
              {VIEWS.map((v) => (
                <option key={v.id} value={v.id}>{v.label}</option>
              ))}
            </select>
          </label>
          <label className="form-group">
            <span className="form-label">Period</span>
            <select className="form-select" value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
              <option value="all">All time</option>
              <option value="thisMonth">This month</option>
              <option value="lastMonth">Last month</option>
              <option value="last3">Last 3 months</option>
              <option value="last6">Last 6 months</option>
              <option value="thisYear">This year</option>
              <option value="month">Choose a month</option>
              <option value="custom">Custom dates</option>
            </select>
          </label>
          {period === "month" && (
            <label className="form-group">
              <span className="form-label">Month</span>
              <input className="form-input" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            </label>
          )}
          {period === "custom" && (
            <>
              <label className="form-group">
                <span className="form-label">From</span>
                <input className="form-input" type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} />
              </label>
              <label className="form-group">
                <span className="form-label">To</span>
                <input className="form-input" type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} />
              </label>
            </>
          )}
          <label className="form-group">
            <span className="form-label">Date based on</span>
            <select className="form-select" value={basis} onChange={(e) => setBasis(e.target.value as DateBasis)}>
              {(Object.keys(BASIS_LABEL) as DateBasis[]).map((b) => (
                <option key={b} value={b}>{BASIS_LABEL[b]}</option>
              ))}
            </select>
          </label>
          <label className="form-group">
            <span className="form-label">Make</span>
            <select
              className="form-select"
              value={make}
              onChange={(e) => {
                setMake(e.target.value);
                setModel("");
              }}
            >
              <option value="">All makes</option>
              {makes.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </label>
          <label className="form-group">
            <span className="form-label">Model</span>
            <select className="form-select" value={model} onChange={(e) => setModel(e.target.value)}>
              <option value="">All models</option>
              {models.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </label>
          <label className="form-group">
            <span className="form-label">Warranty</span>
            <select className="form-select" value={warranty} onChange={(e) => setWarranty(e.target.value as "" | "in" | "out")}>
              <option value="">All</option>
              <option value="in">In warranty</option>
              <option value="out">Out of warranty</option>
            </select>
          </label>
          <label className="form-group">
            <span className="form-label">Service type</span>
            <select className="form-select" value={serviceType} onChange={(e) => setServiceType(e.target.value as "" | "STANDARD" | "ONSITE")}>
              <option value="">All</option>
              <option value="STANDARD">Workshop</option>
              <option value="ONSITE">On-site</option>
            </select>
          </label>
        </div>
        <div className="arp-filter-foot">
          <div className="arp-filter-hint">
            {VIEWS.find((v) => v.id === view)?.hint} · {BASIS_LABEL[basis].toLowerCase()} · {periodText}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setView("summary");
                setBasis("received");
                setPeriod("all");
                setMake("");
                setModel("");
                setWarranty("");
                setServiceType("");
              }}
            >
              Reset
            </button>
            <button type="button" className="btn btn-accent" onClick={exportExcel} disabled={exporting || rows.length === 0}>
              {exporting ? "Preparing Excel…" : "Export to Excel"}
            </button>
          </div>
        </div>
        {exportError ? <div className="arp-error">{exportError}</div> : null}
      </div>

      <div className="arp-summary table-card">
        <div className="arp-summary-title">In short</div>
        <ul>
          {insights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="arp-kpis">
        {kpis.map((k) => (
          <div key={k.label} className="arp-kpi">
            <span className="arp-kpi-bar" style={{ background: k.color }} />
            <div className="arp-kpi-label">{k.label}</div>
            <div className="arp-kpi-value">{fmt(k.value)}</div>
            <div className="arp-kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      <div ref={chartsRef} className="arp-charts">
        <div className="table-card arp-chart">
          <div className="table-header"><div className="table-title">Status wise</div></div>
          <div className="arp-chart-body">
            <DonutChart title="Status wise" slices={statusRows.map((x) => ({ label: x.label, value: x.count, color: x.color }))} />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header">
            <div className="table-title">Received vs dispatched</div>
            <div className="arp-chart-note">{trend.daily ? "Per day" : "Per month"}</div>
          </div>
          <div className="arp-chart-body">
            <LineChart title="Received vs dispatched" points={trend.points} series={trendSeries} />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header">
            <div className="table-title">Top models</div>
            <div className="arp-chart-note">Not yet dispatched vs dispatched</div>
          </div>
          <div className="arp-chart-body">
            <HBarChart title="Top models" rows={topModels} series={modelSeries} labelWidth={220} />
          </div>
        </div>
        <div className="table-card arp-chart">
          <div className="table-header">
            <div className="table-title">{view === "dispatched" ? "Time taken to dispatch" : "How long units are waiting"}</div>
            <div className="arp-chart-note">{view === "dispatched" ? "Days from received to dispatched" : "Days since received, not yet dispatched"}</div>
          </div>
          <div className="arp-chart-body">
            <HBarChart
              title={view === "dispatched" ? "Time taken to dispatch" : "How long units are waiting"}
              rows={view === "dispatched" ? turnaroundRows : ageRows}
              series={[{ key: "n", label: "Units", color: view === "dispatched" ? C_DISPATCHED : C_PENDING }]}
              labelWidth={150}
            />
          </div>
        </div>
      </div>

      <div className="arp-tables">
        <div className="table-card">
          <div className="table-header"><div className="table-title">Status wise</div></div>
          <table className="arp-table">
            <thead>
              <tr><th>Status</th><th className="num">Tickets</th><th className="num">% of total</th></tr>
            </thead>
            <tbody>
              {statusRows.map((x) => (
                <tr key={x.status}>
                  <td><span className="arp-dot" style={{ background: x.color }} />{x.label}</td>
                  <td className="num">{fmt(x.count)}</td>
                  <td className="num">{pct(x.count, stats.total)}%</td>
                </tr>
              ))}
              <tr className="arp-total">
                <td>Total</td>
                <td className="num">{fmt(stats.total)}</td>
                <td className="num">{stats.total ? "100%" : "0%"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="table-card">
          <div className="table-header">
            <div className="table-title">Model wise</div>
            <div className="arp-chart-note">{fmt(modelRows.length)} models</div>
          </div>
          <div className="arp-table-scroll">
            <table className="arp-table">
              <thead>
                <tr>
                  <th>Make</th>
                  <th>Model</th>
                  <th className="num">Tickets</th>
                  <th className="num">Not yet dispatched</th>
                  <th className="num">Under dispatch</th>
                  <th className="num">Dispatched</th>
                  <th className="num">% dispatched</th>
                </tr>
              </thead>
              <tbody>
                {modelPage.items.map((m) => (
                  <tr key={m.make + m.model}>
                    <td>{m.make}</td>
                    <td>{m.model}</td>
                    <td className="num">{fmt(m.total)}</td>
                    <td className={`num${pendingFocus ? " arp-strong" : ""}`}>{fmt(m.pending)}</td>
                    <td className="num">{fmt(m.underDispatch)}</td>
                    <td className="num">{fmt(m.sent)}</td>
                    <td className="num">
                      <span className="arp-meter"><span style={{ width: `${pct(m.sent, m.total)}%` }} /></span>
                      {pct(m.sent, m.total)}%
                    </td>
                  </tr>
                ))}
                {modelRows.length === 0 ? (
                  <tr><td colSpan={7} className="arp-empty">No tickets match these filters.</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
          <Pager p={modelPage} noun="models" />
        </div>
      </div>
    </div>
  );
}
