"use client";

import { useEffect, useState } from "react";
import type { Ticket } from "../types";
import { apiReportsGet, type ReportsData } from "../api";
import AdvancedReports from "./AdvancedReports";
import OverviewDashboard from "./OverviewDashboard";

export default function Reports({ tickets }: { tickets: Ticket[] }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState<ReportsData | null>(null);
  const [tab, setTab] = useState<"advanced" | "overview">("advanced");

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      setLoading(true);
      setError("");
    });
    apiReportsGet({ months: 6 })
      .then((d) => {
        if (!mounted) return;
        setData(d);
      })
      .catch((e) => {
        if (!mounted) return;
        setError(e instanceof Error ? e.message : "Failed to load reports");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="content">
      <div className="page-header">
        <div className="page-title">Reports & Analytics</div>
        <div className="page-sub">Service performance metrics and operational trends</div>
      </div>
      <div className="arp-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "advanced"} className={`arp-tab${tab === "advanced" ? " is-on" : ""}`} onClick={() => setTab("advanced")}>
          Advanced reports
        </button>
        <button type="button" role="tab" aria-selected={tab === "overview"} className={`arp-tab${tab === "overview" ? " is-on" : ""}`} onClick={() => setTab("overview")}>
          Overview
        </button>
      </div>
      {tab === "advanced" ? (
        <AdvancedReports tickets={tickets} />
      ) : (
        <OverviewDashboard tickets={tickets} data={data} loading={loading} error={error} />
      )}
    </div>
  );
}
