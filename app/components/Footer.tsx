"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROJECTS_PHONE_DISPLAY, isProjectServicePath } from "../lib/site";
import { LuFacebook, LuInstagram, LuLinkedin, LuTwitter } from "react-icons/lu";


export default function Footer() {
  // The Design & PMC and EPC pages show only their own number.
  const projectPage = isProjectServicePath(usePathname());
  return (
    <>
      <footer className="ft-wrap">
        <div className="ft-grid">
          {/* Brand */}
          <div className="ft-col">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <img src="/logo.png" alt="Sunce" style={{ width: 44, height: 44, objectFit: "contain", background: "#fff", padding: 4, borderRadius: 8 }} />
              <div style={{ color: "#fff", fontWeight: 400, fontSize: "1.0625rem", letterSpacing: "0.02em" }}>SUNCE</div>
            </div>
            <p className="ft-text">
              Sunce Renewable offers professional and tailored solutions designed to address your specific requirements. Our team of certified technicians is armed with the most advanced tools and expertise to manage a wide range of tasks.
            </p>
          </div>

          {/* Company */}
          <div className="ft-col">
            <h4>Company</h4>
            <ul className="ft-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/management">Management</Link></li>
              <li><Link href="/career">Careers</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="ft-col">
            <h4>Services</h4>
            <ul className="ft-links">
              <li><Link href="/services/solar-inverter">Solar Inverter Repair</Link></li>
              <li><Link href="/services/design-pmc">Design & PMC</Link></li>
              <li><Link href="/services/epc">Solar EPC</Link></li>
              <li><Link href="/services/iot-scada">IoT & SCADA Monitoring</Link></li>
              <li><Link href="/solar-inverter-repair">Repair Locations</Link></li>
              <li><Link href="/solar-inverter-repair/noida">Inverter Repair in Noida</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="ft-col">
            <h4>Resources</h4>
            <ul className="ft-links">
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/brands">Brands We Repair</Link></li>
              <li><Link href="/Brochure-Sunce-Product.pdf" target="_blank">Brochure</Link></li>
              <li><Link href="/terms-conditions">Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="ft-col">
            <h4>Contact Us</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}>
                D-98, Block D, Sector 80, Noida<br />Uttar Pradesh 201305
              </div>
              <div style={{ fontSize: "0.8125rem" }}>
                {projectPage ? PROJECTS_PHONE_DISPLAY : "+91-9540263987, 9354299513"}
              </div>
              <div style={{ fontSize: "0.8125rem" }}>
                info@suncerenewable.com,<br />
                ajeet.mishra@suncerenewable.com
              </div>
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <div className="ft-copy">
            &copy; Copyright {new Date().getFullYear()} by Sunce Renewables Pvt. Ltd.
          </div>
          <div className="ft-socials">
            <a href="#" aria-label="Facebook"><LuFacebook size={17} /></a>
            <a href="#" aria-label="Twitter"><LuTwitter size={17} /></a>
            <a href="#" aria-label="LinkedIn"><LuLinkedin size={17} /></a>
            <a href="#" aria-label="Instagram"><LuInstagram size={17} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
