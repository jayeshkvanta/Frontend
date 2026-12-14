"use client";

import { useEffect, useState } from "react";
import { LuBuilding2, LuChartColumn, LuClipboardCheck, LuHeadset, LuMicroscope, LuWrench } from "react-icons/lu";


function useReveal() {
  useEffect(() => {
    const observed = new WeakSet<Element>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.rv = "in";
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll<HTMLElement>(".rv").forEach((el) => {
      if (!observed.has(el)) { observed.add(el); obs.observe(el); }
    });
    return () => obs.disconnect();
  }, []);
}


export default function ManagementPage() {
  useReveal();

  const leaders = [
    {
      name: "Ajeet Mishra",
      role: "Founder & CEO",
      img: "/ajeet.webp",
      bio: "More Than 10 Years Experience In Solar Industry. Leading Multiple Business Ventures Successfully In Solar And Human Resourcing. Worked With Hero Future Energies & Azure Power. Has Executed Projects Of More Than 100MW In Rooftop And 1GW In Ground Mount Solar. Expertise In Design, Engineering And Construction. Graduate In Electrical Engineering.",
      expertise: ["Design & Engineering", "Business Development", "Solar Project Execution"],
    },
    {
      name: "Divy Tiwari",
      role: "Founder & COO",
      img: "/DIVY-TIWARI-min.png.webp",
      bio: "More Than 8 Years Of Experience In Solar Industry. Have Executed More Than 100MW. Expertise In Project Execution And Site Management. Worked With TCS, Suryaday And Suntrap. Graduate In Electrical Engineering.",
      expertise: ["Project Execution", "Site Management", "Operations"],
    },
    {
      name: "Vedansh Shrivastava",
      role: "Founder & CTO",
      img: "/VEDANSH-SHRIVASTAVA-min.png.webp",
      bio: "More Than 18 Years Of Experience In Solar Industry. Has Executed More Than 500MW. Expertise In Technology And O&M Of Solar Project. Worked With Moser-Baer, Indosolar, RPG. Leadership Experience Of Handling More Team Of More Than 100 At Site And Office. Graduate In Electrical Engineering.",
      expertise: ["Technology & O&M", "Inverter Engineering", "Team Leadership"],
    },
  ];

  const departments = [
    { icon: <LuWrench size={22} />, name: "Service Engineering", count: "120+", desc: "Expert technicians for on-site repairs and maintenance" },
    { icon: <LuChartColumn size={22} />, name: "SCADA & Monitoring", count: "40+", desc: "Real-time monitoring and data analytics specialists" },
    { icon: <LuBuilding2 size={22} />, name: "Project Management", count: "60+", desc: "End-to-end project delivery and coordination" },
    { icon: <LuMicroscope size={22} />, name: "R&D Lab", count: "30+", desc: "PCB-level diagnostics and repair innovation" },
    { icon: <LuHeadset size={22} />, name: "Customer Success", count: "50+", desc: "24/7 support and relationship management" },
    { icon: <LuClipboardCheck size={22} />, name: "Quality & Compliance", count: "50+", desc: "Standards enforcement and audit management" },
  ];

  return (
    <main>

      {/* Hero */}
      <section style={{
        minHeight: "55vh", background: "linear-gradient(135deg, var(--brand-deep) 0%, var(--brand-dark) 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "104px var(--gutter) 48px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 50%, rgba(35,62,153,0.12) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ zIndex: 2, maxWidth: 800 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "5px 14px", borderRadius: 50, fontSize: "0.6875rem", fontWeight: 400, letterSpacing: "0.13em", textTransform: "uppercase", marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold-warm)", display: "inline-block" }} />
            Leadership
          </div>
          <h1 style={{ fontSize: "clamp(1.5rem, 2.2vw, 1.75rem)", fontWeight: 400, color: "#fff", lineHeight: 1.15, margin: "0 0 20px" }}>
            Our Management Team
          </h1>
          <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, maxWidth: 600, margin: "0 auto" }}>
            Led by three visionary technocrats, our leadership team combines entrepreneurial thinking with deep technical expertise.
          </p>
        </div>
      </section>

      {/* Leadership Cards */}
      <section style={{ padding: "56px var(--gutter)", background: "#fff" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div className="rv" style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink)", marginBottom: 10 }}>Founders</div>
            <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)" }}>
              The Visionaries Behind Sunce
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {leaders.map((l, i) => (
              <div key={i} className="rv" style={{
                background: "var(--cream)", border: "1px solid var(--border-site)", borderRadius: 20, overflow: "hidden",
                transition: "transform 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.35s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 24px 60px rgba(20,27,52,0.14)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              >
                <div style={{ height: 6, background: `linear-gradient(90deg, var(--navy), var(--gold-warm))` }} />
                {/* Photo */}
                <div style={{
                  width: "100%", height: 400, overflow: "hidden", background: "var(--cream-dark)",
                }}>
                  <img
                    src={l.img}
                    alt={l.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block", transition: "transform 0.5s cubic-bezier(.22,1,.36,1)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                </div>
                <div style={{ padding: "24px 28px 32px" }}>
                  <h3 style={{ fontSize: "0.9375rem", fontWeight: 400, color: "var(--ink)", marginBottom: 4 }}>{l.name}</h3>
                  <div style={{ fontSize: "0.75rem", color: "var(--ink)", fontWeight: 400, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>{l.role}</div>
                  <p style={{ fontSize: "0.8125rem", color: "var(--ink-2)", lineHeight: 1.75, marginBottom: 20 }}>{l.bio}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {l.expertise.map((e, j) => (
                      <span key={j} style={{
                        background: "rgba(35,62,153,0.08)", color: "var(--ink)", padding: "4px 12px",
                        borderRadius: 50, fontSize: "0.6875rem", fontWeight: 400,
                      }}>{e}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section style={{ padding: "56px var(--gutter)", background: "var(--cream)" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div className="rv" style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink)", marginBottom: 10 }}>Our Teams</div>
            <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)" }}>
              350+ Professionals Across 6 Departments
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {departments.map((d, i) => (
              <div key={i} className="rv" style={{
                background: "#fff", border: "1px solid var(--border-site)", borderRadius: 14, padding: "28px 22px",
                textAlign: "center", transition: "transform 0.3s, box-shadow 0.3s, border-color 0.25s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(20,27,52,0.1)"; e.currentTarget.style.borderColor = "rgba(35,62,153,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = ""; }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--brand-soft)", color: "var(--brand)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>{d.icon}</div>
                <h3 style={{ fontSize: "0.875rem", fontWeight: 400, color: "var(--ink)", marginBottom: 4 }}>{d.name}</h3>
                <div style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--ink)", marginBottom: 8 }}>{d.count}</div>
                <p style={{ fontSize: "0.75rem", color: "var(--ink-3)", lineHeight: 1.6 }}>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
