"use client";

import { useEffect, useState } from "react";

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


export default function ContactPage() {
  useReveal();
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });

  const handleSend = () => {
    const text = `Hi Sunce Renewables!\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nSubject: ${form.subject}\nMessage: ${form.message}`;
    window.open(`https://wa.me/916392189472?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <main>

      {/* Hero */}
      <section style={{
        minHeight: "40vh", background: "var(--brand-deep)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "104px var(--gutter) 40px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ zIndex: 2 }}>
          <h1 style={{ fontSize: "clamp(1.5rem, 2.2vw, 1.75rem)", fontWeight: 400, color: "#fff", lineHeight: 1.15, margin: "0 0 10px" }}>
            Contact
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>
            <a href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</a> / Contact
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "56px var(--gutter)", background: "#fff" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 80 }}>
          
          {/* Left Column */}
          <div className="rv">
            <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", marginBottom: 24 }}>Office Address</h2>
            <div style={{ width: 60, height: 2, background: "#ccc", marginBottom: 24 }} />
            
            <p style={{ fontSize: "0.875rem", color: "var(--ink-3)", lineHeight: 1.7, marginBottom: 24 }}>
              D-98, Block D, Sector 80, Noida (U.P.) 201305
            </p>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: "0.875rem", fontWeight: 400, color: "var(--ink-2)", marginBottom: 8 }}>Phone:</div>
              <div style={{ fontSize: "0.875rem", color: "var(--ink-3)" }}>+91-9540263987, +91-9354299513</div>
            </div>

            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: "0.875rem", fontWeight: 400, color: "var(--ink-2)", marginBottom: 8 }}>Email:</div>
              <div style={{ fontSize: "0.875rem", color: "var(--ink-3)" }}>info@suncerenewable.com,</div>
              <div style={{ fontSize: "0.875rem", color: "var(--ink-3)" }}>ajeet.mishra@suncerenewable.com</div>
            </div>

            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #eee", height: 300 }}>
              <iframe 
                src="https://www.google.com/maps?q=D-98%2C+Block+D%2C+Sector+80%2C+Noida%2C+Uttar+Pradesh+201305&output=embed" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Right Column */}
          <div className="rv">
            <h2 style={{ fontSize: "clamp(1.25rem, 1.7vw, 1.375rem)", fontWeight: 400, color: "var(--ink)", marginBottom: 32 }}>Get A Free Quote</h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <input type="text" placeholder="Your Name" className="contact-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                <input type="text" placeholder="Your Number" className="contact-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
              <input type="email" placeholder="Your email" className="contact-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              <input type="text" placeholder="Subject" className="contact-input" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
              <textarea placeholder="Message" className="contact-input" style={{ height: 160, resize: "none" }} value={form.message} onChange={e => setForm({...form, message: e.target.value})}></textarea>
              <div style={{ marginTop: 8 }}>
                <button className="contact-btn" onClick={handleSend}>Send Message</button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
