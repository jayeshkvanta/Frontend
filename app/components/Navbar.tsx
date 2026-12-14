"use client";


import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuArrowRight, LuChevronDown, LuLayoutGrid, LuMenu, LuX } from "react-icons/lu";

const ERP_ICON = <LuLayoutGrid size={15} aria-hidden />;


export default function Navbar({ onOpen }: { onOpen?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const products = [
    { name: "SNet Portable String Monitoring", img: "/1.png", href: "/products/snet-portable-string-monitoring-device" },
    { name: "SNet - LoRa", img: "/2.png", href: "/products/snet-lora" },
    { name: "SNet Monitoring Box", img: "/SNet String Monitoring Box.webp", href: "/products/snet-string-monitoring-box" },
    { name: "RS485 to Ethernet", img: "/2.png", href: "/products/snet-rs485-to-ethernet-convertor" },
    { name: "SNet IoT Gateway", img: "/3.png", href: "/products/snet-iot-gateway" },
  ];

  const services = [
    { name: "Solar Inverter Repair", href: "/services/solar-inverter" },
    { name: "Design & PMC", href: "/services/design-pmc" },
    { name: "EPC", href: "/services/epc" },
    { name: "IoT & SCADA", href: "/services/iot-scada" },
  ];

  return (
    <>
      <nav
        className="nv"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 var(--gutter)",
          background: "#ffffff",
          borderBottom: "1px solid rgba(20,27,52,0.08)",
          boxShadow: scrolled ? "0 6px 20px rgba(15,23,42,0.08)" : "none",
          transition: "box-shadow 0.3s",
        }}
      >
        <Link href="/" className="nv-brand" style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none" }}>
          <div
            className="nv-logo"
            style={{
              width: 62,
              height: 62,
              background: "transparent",
              border: "none",
              borderRadius: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="/logo.png"
              alt="Sunce"
              style={{ width: 62, height: 62, objectFit: "contain", display: "block" }}
              onError={(e) => {
                const t = e.currentTarget;
                t.style.display = "none";
                if (t.parentElement)
                  t.parentElement.innerHTML = `<span style="font-size: 0.8125rem;font-weight: 400;letter-spacing:.06em">SR</span>`;
              }}
            />
          </div>
          <div className="nv-brand-copy">
            <div
              className="nv-brand-name"
              style={{
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "var(--ink)",
                lineHeight: 1.2,
                marginBottom: 3,
              }}
            >
              Sunce Renewables
            </div>
            <div
              className="nv-brand-sub"
              style={{
                fontSize: "0.5625rem",
                color: "var(--ink-3)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              Imagination · Innovation
              <br />
              Integration · Implementation
            </div>
          </div>
        </Link>

        <div className="nv-r" style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link href="/" style={{ fontSize: "0.75rem", color: "var(--ink)", fontWeight: 400, textDecoration: "none", padding: "9px 16px", borderRadius: 8 }}>Home</Link>
          <div className="nv-dropdown">
            <button className="nv-dropdown-trigger">
              Products
              <LuChevronDown size={14} aria-hidden />
            </button>
            <div className="nv-dropdown-menu">
              {products.map((p, i) => (
                <Link key={i} href={p.href}>
                  {p.img && <img src={p.img} alt="" onError={(e) => e.currentTarget.style.display = 'none'} />}
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="nv-dropdown">
            <button className="nv-dropdown-trigger">
              Services
              <LuChevronDown size={14} aria-hidden />
            </button>
            <div className="nv-dropdown-menu">
              {services.map((s) => (
                <Link key={s.href} href={s.href}>{s.name}</Link>
              ))}
            </div>
          </div>
          <div className="nv-dropdown">
            <button className="nv-dropdown-trigger">
              Company
              <LuChevronDown size={14} aria-hidden />
            </button>
            <div className="nv-dropdown-menu">
              <Link href="/about">About</Link>
              <Link href="/management">Management</Link>
              <Link href="/career">Career</Link>
            </div>
          </div>
          <Link href="/contact" style={{ fontSize: "0.75rem", color: "var(--ink)", fontWeight: 400, textDecoration: "none", padding: "9px 16px", borderRadius: 8 }}>Contact</Link>
          <Link
            href="/login"
            className="nv-erp btn-choco"
            style={{
              fontSize: "0.75rem",
              fontWeight: 400,
              padding: "9px 18px",
              borderRadius: 8,
            }}
          >
            {ERP_ICON} Service Portal
          </Link>
          {onOpen && (
            <button
              onClick={onOpen}
              className="btn-dark nv-qt"
              style={{ padding: "10px 22px", fontSize: "0.75rem" }}
            >
              Get a Quote <LuArrowRight size={15} style={{ verticalAlign: "-3px" }} aria-hidden />
            </button>
          )}
        </div>

        <div className="nv-actions">
          {onOpen && (
            <button onClick={onOpen} className="btn-dark nv-qt-m" style={{ padding: "8px 14px", fontSize: "0.75rem" }}>
              Get a Quote
            </button>
          )}
          <button
            type="button"
            className="nv-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nv-mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <LuX size={20} aria-hidden /> : <LuMenu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      <div id="nv-mobile-menu" className={`nv-mobile${menuOpen ? " open" : ""}`}>
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <div className="nv-mobile-group">Services</div>
        {services.map((sv) => (
          <Link key={sv.href} href={sv.href} className="sub" onClick={() => setMenuOpen(false)}>{sv.name}</Link>
        ))}
        <div className="nv-mobile-group">Products</div>
        {products.map((p) => (
          <Link key={p.href} href={p.href} className="sub" onClick={() => setMenuOpen(false)}>{p.name}</Link>
        ))}
        <div className="nv-mobile-group">Company</div>
        <Link href="/about" className="sub" onClick={() => setMenuOpen(false)}>About</Link>
        <Link href="/management" className="sub" onClick={() => setMenuOpen(false)}>Management</Link>
        <Link href="/career" className="sub" onClick={() => setMenuOpen(false)}>Career</Link>
        <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        <div className="nv-mobile-btns">
          <Link href="/login" className="btn-choco" onClick={() => setMenuOpen(false)}>{ERP_ICON} Service Portal</Link>
          {onOpen && (
            <button type="button" className="btn-dark" onClick={() => { setMenuOpen(false); onOpen(); }}>
              Get a Quote <LuArrowRight size={15} aria-hidden />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
