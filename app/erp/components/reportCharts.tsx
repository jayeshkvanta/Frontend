"use client";

/**
 * Small SVG charts for the Advanced Reports page. Each chart is a self-contained SVG with
 * fixed width/height attributes, inline colours and a plain font, so the same element can
 * be drawn onto a canvas and embedded as a picture in the Excel export.
 */

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

const FONT = "Arial, Helvetica, sans-serif";

type TipRow = { color?: string; label: string; value: string };
type Tip = { x: number; y: number; title: string; rows: TipRow[] };

/** Hover tooltip kept outside the SVG, so the exported chart picture stays clean. */
function useTip() {
  const ref = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const bind = (key: string, title: string, rows: TipRow[]) => ({
    onMouseMove: (e: MouseEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      setActive(key);
      setTip({ x: e.clientX - box.left, y: e.clientY - box.top, title, rows });
    },
    onMouseLeave: () => {
      setActive(null);
      setTip(null);
    },
    style: { cursor: "default" },
  });
  const frame = (W: number, svg: ReactNode) => {
    const width = ref.current?.clientWidth || W;
    const shift = tip ? (tip.x < 90 ? "0%" : tip.x > width - 90 ? "-100%" : "-50%") : "-50%";
    return (
      <div ref={ref} className="rc-wrap" style={{ maxWidth: W }}>
        {svg}
        {tip ? (
          <div className="rc-tip" style={{ left: tip.x, top: tip.y, transform: `translate(${shift}, calc(-100% - 14px))` }}>
            <div className="rc-tip-title">{tip.title}</div>
            {tip.rows.map((r) => (
              <div key={r.label} className="rc-tip-row">
                {r.color ? <span className="rc-tip-dot" style={{ background: r.color }} /> : null}
                <span className="rc-tip-label">{r.label}</span>
                <span className="rc-tip-val">{r.value}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  };
  return { bind, frame, active };
}

const dim = (active: string | null, key: string) => (active && active !== key ? 0.35 : 1);
const pctOf = (v: number, total: number) => (total ? Math.round((v / total) * 1000) / 10 : 0);

export type Slice = { label: string; value: number; color: string };
export type Series = { key: string; label: string; color: string };
export type LinePoint = { label: string; values: Record<string, number> };
export type BarRow = { label: string; values: Record<string, number> };

const fmt = (n: number) => n.toLocaleString("en-IN");

function niceMax(v: number) {
  if (v <= 5) return 5;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * base;
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

/** Donut with its legend drawn inside the SVG (needed for the Excel picture). */
export function DonutChart({ slices, title, centerLabel = "Total" }: { slices: Slice[]; title: string; centerLabel?: string }) {
  const W = 470;
  const rows = Math.max(slices.length, 1);
  const H = Math.max(190, 24 + rows * 22);
  const cx = 95;
  const cy = H / 2;
  const R = 80;
  const r = 52;
  const total = slices.reduce((a, s) => a + s.value, 0);
  const { bind, frame, active } = useTip();
  const sliceTip = (s: Slice) => bind(s.label, s.label, [{ color: s.color, label: "Tickets", value: fmt(s.value) }, { label: "Share", value: `${pctOf(s.value, total)}%` }]);
  let angle = -Math.PI / 2;
  const arcs = slices
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / Math.max(total, 1);
      const a0 = angle;
      const a1 = angle + frac * Math.PI * 2;
      angle = a1;
      if (frac >= 0.9999) return { s, full: true, d: "" };
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a: number, rad: number) => `${cx + rad * Math.cos(a)} ${cy + rad * Math.sin(a)}`;
      const d = `M ${p(a0, R)} A ${R} ${R} 0 ${large} 1 ${p(a1, R)} L ${p(a1, r)} A ${r} ${r} 0 ${large} 0 ${p(a0, r)} Z`;
      return { s, full: false, d };
    });
  return frame(W,
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} data-export={title} style={{ width: "100%", height: "auto", display: "block" }}>
      <rect width={W} height={H} fill="#ffffff" />
      {total === 0 ? (
        <circle cx={cx} cy={cy} r={(R + r) / 2} fill="none" stroke="#e2e8f0" strokeWidth={R - r} />
      ) : (
        arcs.map((a) =>
          a.full ? (
            <circle key={a.s.label} cx={cx} cy={cy} r={(R + r) / 2} fill="none" stroke={a.s.color} strokeWidth={R - r} opacity={dim(active, a.s.label)} {...sliceTip(a.s)} />
          ) : (
            <path key={a.s.label} d={a.d} fill={a.s.color} stroke="#ffffff" strokeWidth={2} opacity={dim(active, a.s.label)} {...sliceTip(a.s)} />
          ),
        )
      )}
      <text x={cx} y={cy - 2} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill="#0f172a">{fmt(total)}</text>
      <text x={cx} y={cy + 15} textAnchor="middle" fontFamily={FONT} fontSize={11} fill="#64748b">{centerLabel}</text>
      {slices.map((s, i) => {
        const y = cy - (rows * 22) / 2 + i * 22 + 11;
        const pct = pctOf(s.value, total);
        return (
          <g key={s.label} opacity={dim(active, s.label)} {...sliceTip(s)}>
            <rect x={196} y={y - 11} width={W - 196} height={22} fill="#000000" fillOpacity={0} />
            <rect x={200} y={y - 6} width={10} height={10} rx={2} fill={s.color} />
            <text x={216} y={y + 3} fontFamily={FONT} fontSize={12} fill="#334155">{clip(s.label, 24)}</text>
            <text x={W - 8} y={y + 3} textAnchor="end" fontFamily={FONT} fontSize={12} fontWeight={700} fill="#0f172a">
              {fmt(s.value)} <tspan fill="#64748b" fontWeight={400}>({pct}%)</tspan>
            </text>
          </g>
        );
      })}
    </svg>,
  );
}

/** Line chart for trends over time, one line per series, values printed on each point. */
export function LineChart({ points, series, title, width = 640 }: { points: LinePoint[]; series: Series[]; title: string; width?: number }) {
  const W = width;
  const H = 240;
  const L = 48;
  const R = 20;
  const T = 40;
  const B = 46;
  const max = niceMax(Math.max(1, ...points.flatMap((p) => series.map((s) => p.values[s.key] || 0))));
  const n = Math.max(points.length, 1);
  const x = (i: number) => (n === 1 ? L + (W - L - R) / 2 : L + (i * (W - L - R)) / (n - 1));
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const step = Math.max(1, Math.ceil(n / 12));
  const showValues = n <= 18;
  const { bind, frame, active } = useTip();
  const colW = (W - L - R) / n;
  return frame(W,
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} data-export={title} style={{ width: "100%", height: "auto", display: "block" }}>
      <rect width={W} height={H} fill="#ffffff" />
      {series.map((s, i) => (
        <g key={s.key}>
          <rect x={L + i * 150} y={10} width={14} height={4} rx={2} fill={s.color} />
          <text x={L + i * 150 + 20} y={16} fontFamily={FONT} fontSize={12} fill="#334155">{s.label}</text>
        </g>
      ))}
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <g key={f}>
          <line x1={L} x2={W - R} y1={y(max * f)} y2={y(max * f)} stroke="#e2e8f0" />
          <text x={L - 8} y={y(max * f) + 4} textAnchor="end" fontFamily={FONT} fontSize={11} fill="#64748b">{fmt(Math.round(max * f))}</text>
        </g>
      ))}
      {points.map((p, i) =>
        i % step === 0 || i === n - 1 ? (
          <text key={p.label + i} x={x(i)} y={H - B + 18} textAnchor="middle" fontFamily={FONT} fontSize={11} fill="#64748b">{p.label}</text>
        ) : null,
      )}
      {series.map((s) => (
        <g key={s.key}>
          <polyline
            fill="none"
            stroke={s.color}
            strokeWidth={2.5}
            strokeLinejoin="round"
            points={points.map((p, i) => `${x(i)},${y(p.values[s.key] || 0)}`).join(" ")}
          />
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={x(i)} cy={y(p.values[s.key] || 0)} r={3.5} fill="#ffffff" stroke={s.color} strokeWidth={2} />
              {showValues && (p.values[s.key] || 0) > 0 ? (
                <text x={x(i)} y={y(p.values[s.key] || 0) - 8} textAnchor="middle" fontFamily={FONT} fontSize={10} fill={s.color} fontWeight={700}>
                  {fmt(p.values[s.key] || 0)}
                </text>
              ) : null}
            </g>
          ))}
        </g>
      ))}
      {points.map((p, i) => {
        const key = String(i);
        return (
          <g key={"h" + i} {...bind(key, p.label, series.map((s) => ({ color: s.color, label: s.label, value: fmt(p.values[s.key] || 0) })))}>
            {active === key ? <line x1={x(i)} x2={x(i)} y1={T} y2={H - B} stroke="#94a3b8" strokeDasharray="3 3" /> : null}
            <rect x={x(i) - colW / 2} y={T} width={colW} height={H - T - B} fill="#000000" fillOpacity={0} />
          </g>
        );
      })}
    </svg>,
  );
}

/** Horizontal bars, stacked when there is more than one series. Total printed at the end. */
export function HBarChart({ rows, series, title, labelWidth = 200 }: { rows: BarRow[]; series: Series[]; title: string; labelWidth?: number }) {
  const W = 640;
  const rowH = 24;
  const T = series.length > 1 ? 34 : 12;
  const H = T + Math.max(rows.length, 1) * rowH + 10;
  const L = labelWidth;
  const R = 70;
  const max = Math.max(1, ...rows.map((r) => series.reduce((a, s) => a + (r.values[s.key] || 0), 0)));
  const scale = (v: number) => ((W - L - R) * v) / max;
  const { bind, frame, active } = useTip();
  return frame(W,
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} data-export={title} style={{ width: "100%", height: "auto", display: "block" }}>
      <rect width={W} height={H} fill="#ffffff" />
      {series.length > 1 &&
        series.map((s, i) => (
          <g key={s.key}>
            <rect x={L + i * 150} y={10} width={12} height={12} rx={3} fill={s.color} />
            <text x={L + i * 150 + 18} y={20} fontFamily={FONT} fontSize={12} fill="#334155">{s.label}</text>
          </g>
        ))}
      {rows.length === 0 ? (
        <text x={W / 2} y={T + 20} textAnchor="middle" fontFamily={FONT} fontSize={13} fill="#94a3b8">No data for this selection</text>
      ) : null}
      {rows.map((r, i) => {
        const yy = T + i * rowH;
        let xx = L;
        const total = series.reduce((a, s) => a + (r.values[s.key] || 0), 0);
        const key = String(i);
        const tipRows: TipRow[] = series.map((s) => ({ color: s.color, label: s.label, value: fmt(r.values[s.key] || 0) }));
        if (series.length > 1) tipRows.push({ label: "Total", value: fmt(total) });
        return (
          <g key={r.label + i} opacity={dim(active, key)} {...bind(key, r.label, tipRows)}>
            <rect x={0} y={yy} width={W} height={rowH} fill="#000000" fillOpacity={0} />
            <text x={L - 10} y={yy + rowH / 2 + 4} textAnchor="end" fontFamily={FONT} fontSize={11} fill="#334155">{clip(r.label, Math.floor(labelWidth / 7))}</text>
            <rect x={L} y={yy + 6} width={W - L - R} height={rowH - 12} rx={4} fill="#f1f5f9" />
            {series.map((s) => {
              const w = scale(r.values[s.key] || 0);
              const el = w > 0 ? <rect key={s.key} x={xx} y={yy + 6} width={w} height={rowH - 12} fill={s.color} rx={series.length === 1 ? 4 : 0} /> : null;
              xx += w;
              return el;
            })}
            <text x={L + scale(total) + 8} y={yy + rowH / 2 + 4} fontFamily={FONT} fontSize={11} fontWeight={700} fill="#0f172a">{fmt(total)}</text>
          </g>
        );
      })}
    </svg>,
  );
}

/** Vertical columns, grouped side by side per label, value printed above each column. */
export function VBarChart({ points, series, title, width = 1100 }: { points: LinePoint[]; series: Series[]; title: string; width?: number }) {
  const W = width;
  const H = 240;
  const L = 48;
  const R = 16;
  const T = 40;
  const B = 40;
  const max = niceMax(Math.max(1, ...points.flatMap((p) => series.map((s) => p.values[s.key] || 0))));
  const n = Math.max(points.length, 1);
  const slot = (W - L - R) / n;
  const barW = Math.min(26, (slot * 0.72) / series.length);
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const { bind, frame, active } = useTip();
  return frame(W,
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} data-export={title} style={{ width: "100%", height: "auto", display: "block" }}>
      <rect width={W} height={H} fill="#ffffff" />
      {series.map((s, i) => (
        <g key={s.key}>
          <rect x={L + i * 150} y={10} width={12} height={12} rx={3} fill={s.color} />
          <text x={L + i * 150 + 18} y={20} fontFamily={FONT} fontSize={12} fill="#334155">{s.label}</text>
        </g>
      ))}
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <g key={f}>
          <line x1={L} x2={W - R} y1={y(max * f)} y2={y(max * f)} stroke="#e2e8f0" />
          <text x={L - 8} y={y(max * f) + 4} textAnchor="end" fontFamily={FONT} fontSize={11} fill="#64748b">{fmt(Math.round(max * f))}</text>
        </g>
      ))}
      {points.map((p, i) => {
        const x0 = L + i * slot + (slot - barW * series.length) / 2;
        const key = String(i);
        return (
          <g key={p.label + i} opacity={dim(active, key)} {...bind(key, p.label, series.map((s) => ({ color: s.color, label: s.label, value: fmt(p.values[s.key] || 0) })))}>
            <rect x={L + i * slot} y={T} width={slot} height={H - T - B + 24} fill="#000000" fillOpacity={0} />
            {series.map((s, j) => {
              const v = p.values[s.key] || 0;
              return (
                <g key={s.key}>
                  <rect x={x0 + j * barW} y={y(v)} width={barW - 2} height={Math.max(0, H - B - y(v))} rx={3} fill={s.color} />
                  {v > 0 ? (
                    <text x={x0 + j * barW + (barW - 2) / 2} y={y(v) - 5} textAnchor="middle" fontFamily={FONT} fontSize={10} fontWeight={700} fill="#334155">{fmt(v)}</text>
                  ) : null}
                </g>
              );
            })}
            <text x={L + i * slot + slot / 2} y={H - B + 18} textAnchor="middle" fontFamily={FONT} fontSize={11} fill="#64748b">{p.label}</text>
          </g>
        );
      })}
    </svg>,
  );
}

/**
 * Paging for report tables. The page resets to 1 whenever the rows change (new filters),
 * without an effect: the stored page only counts for the rows it was set on.
 */
export function usePaged<T>(rows: T[], size = 10) {
  const [state, setState] = useState<{ rows: T[]; page: number }>({ rows, page: 1 });
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const page = state.rows === rows ? Math.min(state.page, pages) : 1;
  const start = (page - 1) * size;
  return {
    items: rows.slice(start, start + size),
    page,
    pages,
    from: rows.length ? start + 1 : 0,
    to: Math.min(rows.length, start + size),
    total: rows.length,
    go: (p: number) => setState({ rows, page: Math.max(1, Math.min(pages, p)) }),
  };
}

export function Pager({ p, noun = "rows" }: { p: ReturnType<typeof usePaged>; noun?: string }) {
  if (p.total <= 0) return null;
  return (
    <div className="arp-pager">
      <div className="arp-pager-info">Showing {fmt(p.from)}–{fmt(p.to)} of {fmt(p.total)} {noun}</div>
      <div className="arp-pager-ctrl">
        <button type="button" className="btn btn-ghost btn-sm" disabled={p.page <= 1} onClick={() => p.go(p.page - 1)}>Prev</button>
        <span className="arp-pager-page">Page {p.page}/{p.pages}</span>
        <button type="button" className="btn btn-ghost btn-sm" disabled={p.page >= p.pages} onClick={() => p.go(p.page + 1)}>Next</button>
      </div>
    </div>
  );
}

/** Draws an on-screen chart SVG onto a canvas and returns a PNG (base64, no prefix). */
export async function svgToPngBase64(svg: SVGSVGElement, scale = 2): Promise<{ base64: string; width: number; height: number }> {
  const width = Number(svg.getAttribute("width")) || svg.viewBox.baseVal.width;
  const height = Number(svg.getAttribute("height")) || svg.viewBox.baseVal.height;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.removeAttribute("style");
  const xml = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Chart image failed to render"));
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not available");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { base64: canvas.toDataURL("image/png").split(",")[1], width, height };
  } finally {
    URL.revokeObjectURL(url);
  }
}
