"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuArrowRight, LuCheck, LuChartBar, LuChartColumn, LuHardHat, LuWrench } from "react-icons/lu";

/** How long each service stays on screen before moving to the next one. */
const SLIDE_MS = 6000;

type ServiceTab = {
  id: string;
  title: string;
  short: string;
  sub: string;
  Icon: IconType;
  href: string;
  body: ReactNode;
  points: string[];
  links: Array<{ label: string; href: string }>;
};

/** Direct links shown in the "Service Focus" list beside the tabs. */
const SERVICE_AREAS = [
  { label: "Solar inverter repair services", href: "/services/solar-inverter" },
  { label: "Design & PMC", href: "/services/design-pmc" },
  { label: "Solar EPC", href: "/services/epc" },
  { label: "IoT & SCADA monitoring", href: "/services/iot-scada" },
  { label: "Solar inverter repair in Noida", href: "/solar-inverter-repair/noida" },
  { label: "Solar inverter maintenance & AMC", href: "/services/solar-inverter-maintenance-amc" },
  { label: "Solar plant O&M services", href: "/services/solar-plant-operation-maintenance" },
  { label: "SNet monitoring products", href: "/products" },
  { label: "Brands we repair", href: "/brands" },
];

const TABS: ServiceTab[] = [
  {
    id: "inverter",
    title: "Solar Inverter Services",
    short: "Inverter",
    sub: "Repair · AMC · PCB",
    Icon: LuWrench,
    href: "/services/solar-inverter",
    body: (
      <>
        When an inverter fails, replacement is not always the smartest option.
        Our team diagnoses string and central inverters from leading brands down
        to the PCB, including out-of-warranty units, and backs repairs with
        preventive maintenance, AMC contracts and complete plant O&amp;M —
        cleaning plans, electrical checks, breakdown response and service
        reporting.
      </>
    ),
    points: [
      "On-grid, off-grid, hybrid, string and central inverters",
      "Workshop repair in Noida plus on-site service across India",
      "Repair reports with root cause and test results",
    ],
    links: [
      { label: "Solar inverter repair services", href: "/services/solar-inverter" },
      { label: "Solar inverter repair in Noida", href: "/solar-inverter-repair/noida" },
      { label: "Solar inverter maintenance & AMC", href: "/services/solar-inverter-maintenance-amc" },
      { label: "Solar plant O&M services", href: "/services/solar-plant-operation-maintenance" },
      { label: "Brands we repair", href: "/brands" },
    ],
  },
  {
    id: "design",
    title: "Design and PMC",
    short: "Design & PMC",
    sub: "Solar · Substation · TL",
    Icon: LuChartColumn,
    href: "/services/design-pmc",
    body: (
      <>
        We deliver IEC / IS compliant design engineering for solar plants, 220 kV
        and 400 kV substations and 66 kV to 765 kV transmission lines,
        independent project management consultancy from pre-planning to
        handover, and Lender&apos;s Independent Engineering for banks and
        financial institutions. Our teams have supported more than 3150 MW of
        projects.
      </>
    ),
    points: [
      "DPR, layouts, SLDs and detailed engineering drawings",
      "Vendor drawing review, site inspection and quality audits",
      "Schedule, cost and progress tracking through to commissioning",
    ],
    links: [{ label: "Design & PMC", href: "/services/design-pmc" }],
  },
  {
    id: "epc",
    title: "Solar EPC",
    short: "EPC",
    sub: "Rooftop to utility scale",
    Icon: LuHardHat,
    href: "/services/epc",
    body: (
      <>
        One contract from engineering to commissioning. Our EPC team handles
        plant layout and electrical design, procurement of modules, inverters
        and balance of system, and construction — from 1 MW rooftops to 500 MW+
        ground-mount projects and substations up to 400 kV, to IS / IEC
        standards.
      </>
    ),
    points: [
      "Single point of responsibility from design to handover",
      "Quality-checked procurement of modules, inverters and BOS",
      "Testing, commissioning and grid synchronisation support",
    ],
    links: [{ label: "Solar EPC", href: "/services/epc" }],
  },
  {
    id: "iot",
    title: "IoT and SCADA Monitoring",
    short: "IoT & SCADA",
    sub: "Real-time monitoring",
    Icon: LuChartBar,
    href: "/services/iot-scada",
    body: (
      <>
        Many plants lose revenue because small faults go unnoticed. Our SNet
        string monitoring devices, LoRa modules and IoT gateways feed live
        dashboards and automated alerts, so owners see inverter and string-level
        performance from anywhere and act before generation drops.
      </>
    ),
    points: [
      "String-level current and voltage monitoring with SNet devices",
      "Live dashboards with alerts for faults and underperformance",
      "Data logging and reports for plant owners and O&M teams",
    ],
    links: [
      { label: "IoT & SCADA monitoring", href: "/services/iot-scada" },
      { label: "SNet monitoring products", href: "/products" },
    ],
  },
];

export default function SeoContent() {
  const [active, setActive] = useState(0);
  // Bumped on every manual pick so the progress bar restarts from zero.
  const [cycle, setCycle] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const paused = hovered || !inView;

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };
  const next = () => setActive((i) => (i + 1) % TABS.length);

  return (
    <section
      ref={rootRef}
      className="seo-section"
      aria-labelledby="solar-service-seo-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="seo-wrap">
        <div className="seo-head">
          <div className="seo-kicker">Solar Energy Service Experts</div>
          <h2 id="solar-service-seo-title">
            Solar Inverter Repair, Design, EPC &amp; PMC and IoT &amp; SCADA Across India
          </h2>
          <p className="seo-intro">
            Sunce Renewables is an ISO 9001 certified solar energy company based
            in Noida, serving project owners, EPC firms, lenders, industries,
            institutions and utility-scale plants across India. Our work covers
            the full life of a solar asset through four service lines: solar
            inverter services, design and PMC, EPC, and IoT and SCADA
            monitoring.
          </p>
        </div>

        <div className="seo-tabs-wrap">
          <div className="seo-tabs" role="tablist" aria-label="Our service lines">
            {TABS.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`seo-tab-${t.id}`}
                  aria-selected={isActive}
                  aria-controls={`seo-panel-${t.id}`}
                  className={`seo-tab${isActive ? " is-active" : ""}`}
                  onClick={() => pick(i)}
                >
                  <span className="seo-tab-ic"><t.Icon size={20} aria-hidden /></span>
                  <span className="seo-tab-text">
                    <span className="seo-tab-title">
                      <span className="seo-tab-full">{t.title}</span>
                      <span className="seo-tab-short">{t.short}</span>
                    </span>
                    <span className="seo-tab-sub">{t.sub}</span>
                  </span>
                  <span className="seo-tab-track" aria-hidden="true">
                    {isActive && !reduceMotion && (
                      <span
                        key={`${active}-${cycle}`}
                        className="seo-tab-fill"
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={next}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* All panels stay in the page (for search engines); only the active one is shown. */}
          <div className="seo-panels">
            {TABS.map((t, i) => {
              const isActive = i === active;
              return (
                <div
                  key={t.id}
                  id={`seo-panel-${t.id}`}
                  role="tabpanel"
                  aria-labelledby={`seo-tab-${t.id}`}
                  className={`seo-panel${isActive ? " is-active" : ""}`}
                >
                  <div className="seo-panel-top">
                    <span className="seo-panel-ic"><t.Icon size={20} aria-hidden /></span>
                    <h3>{t.title}</h3>
                  </div>
                  <p>{t.body}</p>
                  <ul className="seo-panel-points">
                    {t.points.map((pt) => (
                      <li key={pt}><LuCheck size={15} aria-hidden /> {pt}</li>
                    ))}
                  </ul>
                  <Link href={t.href} className="seo-panel-cta" tabIndex={isActive ? 0 : -1}>
                    Explore {t.title} <LuArrowRight size={16} aria-hidden />
                  </Link>
                </div>
              );
            })}
          </div>

          <aside className="seo-focus" aria-label="Solar service links">
            <h3>Service Focus</h3>
            <ul>
              {SERVICE_AREAS.map((area) => {
                const related = TABS[active].links.some((l) => l.href === area.href);
                return (
                  <li key={area.href} className={related ? "is-related" : undefined}>
                    <Link href={area.href}>{area.label}</Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <p className="seo-outro">
          Whether you are planning a new solar project, need a partner to
          manage construction, or want an existing plant repaired, maintained
          and monitored, Sunce Renewables gives you one accountable team — in
          Noida, Delhi NCR and across India.
        </p>
      </div>
    </section>
  );
}
