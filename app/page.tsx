"use client";
import { useState, useEffect, useRef, useMemo } from "react";

// ═══════════════════════════════════════════════════════════════
// VALENZA — Hand-Drawn Sketch Website (Production Build)
// ═══════════════════════════════════════════════════════════════

// Replace with your real values from https://supabase.com → Settings → API
const SUPABASE_URL = "https://YOUR-PROJECT-REF.supabase.co";
const SUPABASE_ANON_KEY = "YOUR-ANON-KEY-HERE";

const C = {
  paper: "#FDF9F0",
  paperLines: "#D4CFC4",
  ink: "#2C2C2C",
  inkLight: "#5A5A5A",
  inkFaint: "#9E9A90",
  pencil: "#3D3D3D",
  blue: "#4A7BF7",
  red: "#E85D5D",
  green: "#4CAF50",
  orange: "#FFB74D",
  yellow: "#FFF176",
  yellowDark: "#FFE93E",
  stickyYellow: "#FFF9C4",
  stickyPink: "#F8BBD0",
  stickyBlue: "#BBDEFB",
  stickyGreen: "#C8E6C9",
  tape: "rgba(255,235,170,0.7)",
  white: "#FFFFFF",
  whatsapp: "#25D366",
};

const HAND = "'Caveat', cursive";
const BODY = "'Patrick Hand', cursive";

function wb(x: number, y: number, v = 1.2): [number, number] {
  return [x + (Math.random() - 0.5) * v, y + (Math.random() - 0.5) * v];
}

function WobblyBox({ children, color = C.pencil, sw = 1.8, fill = "none", pad = "24px", style = {} }: {
  children: React.ReactNode; color?: string; sw?: number; fill?: string; pad?: string; style?: React.CSSProperties;
}) {
  const id = useRef(Math.random().toString(36).slice(2)).current;
  const path = useMemo(() => {
    const pts: [number, number][] = [];
    for (let x = 0; x <= 100; x += 8) pts.push(wb(x, 0));
    for (let y = 0; y <= 100; y += 8) pts.push(wb(100, y));
    for (let x = 100; x >= 0; x -= 8) pts.push(wb(x, 100));
    for (let y = 100; y >= 0; y -= 8) pts.push(wb(0, y));
    return "M " + pts.map(p => p.join(",")).join(" L ") + " Z";
  }, [id]);
  return (
    <div style={{ position: "relative", ...style }}>
      <svg viewBox="-2 -2 104 104" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <path d={path} fill={fill} stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <div style={{ position: "relative", padding: pad }}>{children}</div>
    </div>
  );
}

function WobblyUnderline({ color = C.red, w = "100%", h = 8 }: { color?: string; w?: string; h?: number }) {
  const path = useMemo(() => {
    const pts: [number, number][] = [];
    for (let x = 0; x <= 100; x += 5) pts.push([x, 50 + (Math.random() - 0.5) * 30]);
    return "M " + pts.map(p => p.join(",")).join(" L ");
  }, []);
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: w, height: h, display: "block" }}>
      <path d={path} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DoodleCircle({ size = 60, color = C.red, sw = 2 }: { size?: number; color?: string; sw?: number }) {
  const path = useMemo(() => {
    const pts: [number, number][] = [];
    for (let a = 0; a <= 380; a += 15) {
      const r = (size / 2 - 4) + (Math.random() - 0.5) * 3;
      pts.push([size / 2 + Math.cos(a * Math.PI / 180) * r, size / 2 + Math.sin(a * Math.PI / 180) * r]);
    }
    return "M " + pts.map(p => p.join(",")).join(" L ");
  }, [size]);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <path d={path} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)", transition: `all 0.6s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

function Hi({ children, color = C.yellow }: { children: React.ReactNode; color?: string }) {
  return <span style={{ background: `linear-gradient(180deg, transparent 55%, ${color} 55%, ${color} 90%, transparent 90%)`, padding: "0 4px" }}>{children}</span>;
}

function StickyNote({ children, color = C.stickyYellow, rot = 0, style: sx = {} }: {
  children: React.ReactNode; color?: string; rot?: number; style?: React.CSSProperties;
}) {
  return (
    <div style={{ background: color, padding: "24px 20px", transform: `rotate(${rot}deg)`, boxShadow: "2px 4px 12px rgba(0,0,0,0.1)", position: "relative", transition: "transform 0.3s ease", ...sx }}
      onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = `rotate(${rot * 0.3}deg) scale(1.02)`}
      onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = `rotate(${rot}deg)`}
    >
      <div style={{ position: "absolute", top: "-8px", left: "50%", transform: "translateX(-50%)", width: "60px", height: "18px", background: C.tape, borderRadius: "2px", border: "1px solid rgba(200,180,100,0.3)" }} />
      {children}
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);
  const go = (id: string) => { setMenuOpen(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100); };
  const links = ["services", "automation", "zoho", "clients", "contact"];
  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: scrolled ? "10px 20px" : "14px 20px", background: scrolled ? C.paper + "F5" : "transparent", backdropFilter: scrolled ? "blur(8px)" : "none", borderBottom: scrolled ? `2px dashed ${C.paperLines}` : "none", transition: "all 0.3s", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", zIndex: 110 }}>
          <DoodleCircle size={32} color={C.blue} sw={2.5} />
          <span style={{ fontFamily: HAND, fontSize: "24px", fontWeight: 700, color: C.ink, marginLeft: "-24px", position: "relative" }}>V</span>
          <span style={{ fontFamily: HAND, fontSize: "22px", fontWeight: 700, color: C.ink, marginLeft: "8px" }}>Valenza</span>
        </div>
        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {links.map(id => (
            <span key={id} onClick={() => go(id)} style={{ fontFamily: BODY, fontSize: "17px", color: C.inkLight, cursor: "pointer", transition: "color 0.2s", textTransform: "capitalize" }}
              onMouseEnter={e => (e.currentTarget as HTMLSpanElement).style.color = C.blue}
              onMouseLeave={e => (e.currentTarget as HTMLSpanElement).style.color = C.inkLight}
            >{id}</span>
          ))}
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{ fontFamily: HAND, fontSize: "17px", fontWeight: 700, color: C.whatsapp, textDecoration: "none", padding: "6px 14px", border: `2px solid ${C.whatsapp}`, borderRadius: "4px", transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = C.whatsapp; (e.currentTarget as HTMLAnchorElement).style.color = C.white; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = C.whatsapp; }}
          >WhatsApp us!</a>
        </div>
        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px", zIndex: 110, position: "relative" }}>
          <div style={{ width: "26px", display: "flex", flexDirection: "column", gap: menuOpen ? "0px" : "6px", transition: "all 0.3s" }}>
            <div style={{ width: "26px", height: "3px", background: C.ink, borderRadius: "2px", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none" }} />
            <div style={{ width: "26px", height: "3px", background: C.ink, borderRadius: "2px", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: "26px", height: "3px", background: C.ink, borderRadius: "2px", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none" }} />
          </div>
        </button>
      </nav>
      <div style={{ position: "fixed", inset: 0, zIndex: 105, background: C.paper, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none", transition: "opacity 0.35s ease" }}>
        {links.map((id, i) => (
          <span key={id} onClick={() => go(id)} style={{ fontFamily: HAND, fontSize: "36px", fontWeight: 700, color: C.ink, cursor: "pointer", textTransform: "capitalize", transform: menuOpen ? "translateY(0)" : "translateY(20px)", opacity: menuOpen ? 1 : 0, transition: `all 0.4s ease ${i * 0.06}s` }}>{id}</span>
        ))}
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{ fontFamily: HAND, fontSize: "24px", fontWeight: 700, color: C.white, textDecoration: "none", padding: "12px 32px", background: C.whatsapp, border: `3px solid ${C.ink}`, marginTop: "12px", transform: menuOpen ? "translateY(0)" : "translateY(20px)", opacity: menuOpen ? 1 : 0, transition: `all 0.4s ease 0.3s` }}>WhatsApp us!</a>
      </div>
    </>
  );
}

function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 20px 60px", maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0, backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}40 31px, ${C.paperLines}40 32px)`, backgroundSize: "100% 32px" }} />
      <div className="hero-margin-line" style={{ position: "absolute", left: "60px", top: 0, bottom: 0, width: "2px", background: `${C.red}30`, zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <Reveal><div style={{ fontFamily: HAND, fontSize: "clamp(14px, 3vw, 16px)", color: C.blue, transform: "rotate(-1deg)" }}>★ education consultancy × automation studio</div></Reveal>
        <Reveal delay={0.1}>
          <h1 style={{ fontFamily: HAND, fontSize: "clamp(40px, 9vw, 84px)", fontWeight: 700, color: C.ink, lineHeight: 1.0, margin: "8px 0 0" }}>
            We build the<br /><Hi color={C.yellowDark}>automations</Hi><br /><span style={{ color: C.inkLight }}>you keep</span><br />
            <span style={{ position: "relative", display: "inline-block" }}>putting off.<WobblyUnderline color={C.red} w="100%" h={10} /></span>
          </h1>
        </Reveal>
        <Reveal delay={0.25}><p style={{ fontFamily: BODY, fontSize: "clamp(16px, 3vw, 20px)", color: C.inkLight, lineHeight: 1.7, maxWidth: "520px", margin: "24px 0 32px" }}>Valenza wires up your n8n workflows, Zoho CRM, WhatsApp bots, and payment systems so your team stops doing the same thing twice.</p></Reveal>
        <Reveal delay={0.35}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <WobblyBox color={C.blue} sw={2.2} fill={C.blue} pad="12px 28px" style={{ cursor: "pointer" }}>
              <span onClick={() => go("contact")} style={{ fontFamily: HAND, fontSize: "clamp(17px, 3vw, 20px)", fontWeight: 700, color: C.white, cursor: "pointer" }}>Book a free audit →</span>
            </WobblyBox>
            <span onClick={() => go("services")} style={{ fontFamily: BODY, fontSize: "clamp(15px, 3vw, 18px)", color: C.blue, cursor: "pointer", borderBottom: `2px dashed ${C.blue}`, paddingBottom: "2px" }}>see what we do</span>
          </div>
        </Reveal>
        <Reveal delay={0.5}>
          <div className="hero-stats" style={{ display: "flex", gap: "clamp(20px, 5vw, 40px)", marginTop: "48px" }}>
            {[{ n: "50+", l: "workflows built" }, { n: "12", l: "happy clients" }, { n: "3x", l: "efficiency gain" }].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: HAND, fontSize: "clamp(28px, 5vw, 36px)", fontWeight: 700, color: C.ink }}>{s.n}</div>
                <div style={{ fontFamily: BODY, fontSize: "clamp(12px, 2.5vw, 15px)", color: C.inkFaint }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="hero-sticky" style={{ position: "absolute", right: "3%", bottom: "12%", transform: "rotate(4deg)" }}>
        <StickyNote color={C.stickyYellow} rot={3}>
          <div style={{ fontFamily: HAND, fontSize: "clamp(14px, 2vw, 17px)", color: C.ink, lineHeight: 1.4 }}>
            &quot;Stop copying data<br />between 5 tabs<br />every morning&quot;<br /><span style={{ fontSize: "clamp(12px, 1.5vw, 14px)", color: C.inkFaint }}>— every client ever</span>
          </div>
        </StickyNote>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "n8n Automation", desc: "Custom workflows that connect your apps, move data, send messages, and run your operations on autopilot.", icon: "⚡", color: C.stickyYellow, rot: -2 },
    { title: "Zoho CRM Setup", desc: "Full Zoho ecosystem — CRM, Books, Campaigns, Desk, Analytics. Configured for your exact team structure.", icon: "📊", color: C.stickyBlue, rot: 1 },
    { title: "WhatsApp Bots", desc: "Auto-welcome leads, send follow-ups, appointment reminders, payment confirmations. All via WATI or Twilio.", icon: "💬", color: C.stickyGreen, rot: -1 },
    { title: "Lead Management", desc: "Capture from Facebook, Instagram, website, WhatsApp. Score, assign to counselors, nurture automatically.", icon: "📥", color: C.stickyPink, rot: 2 },
    { title: "Payment Integration", desc: "Razorpay checkout → auto-receipt → Zoho Books invoice → student notified → ledger updated. Zero manual.", icon: "💰", color: C.stickyYellow, rot: -1.5 },
    { title: "Custom Dashboards", desc: "Live dashboards for pipeline, revenue, counselor performance. Auto-generated PDF reports every Monday.", icon: "📈", color: C.stickyBlue, rot: 1.5 },
  ];
  return (
    <section id="services" style={{ padding: "60px 20px 80px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: HAND, fontSize: "16px", color: C.blue }}>~ what we do ~</div>
        <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px, 6vw, 52px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>Our <Hi>services</Hi></h2>
        <p style={{ fontFamily: BODY, fontSize: "clamp(16px, 3vw, 18px)", color: C.inkLight, maxWidth: "500px", lineHeight: 1.6 }}>Everything your business needs to stop doing things the hard way.</p>
      </Reveal>
      <div className="grid-services" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 310px), 1fr))", gap: "24px", marginTop: "40px" }}>
        {services.map((s, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <StickyNote color={s.color} rot={s.rot} style={{ height: "100%" }}>
              <div style={{ fontSize: "28px", marginBottom: "10px", marginTop: "8px" }}>{s.icon}</div>
              <h3 style={{ fontFamily: HAND, fontSize: "clamp(22px, 4vw, 26px)", fontWeight: 700, color: C.ink, marginBottom: "6px" }}>{s.title}</h3>
              <p style={{ fontFamily: BODY, fontSize: "clamp(14px, 2.5vw, 15px)", color: C.inkLight, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AutomationDetail() {
  const workflows = [
    { title: "Lead Capture → CRM", desc: "Facebook ad → Zoho CRM in 60 seconds → assigned to counselor → WhatsApp welcome sent", tag: "saves 4 hrs/day", color: C.red },
    { title: "Application Tracker", desc: "Student uploads docs → status auto-updates everywhere → counselor notified → deadline reminders fire", tag: "zero missed deadlines", color: C.blue },
    { title: "Payment Pipeline", desc: "Razorpay payment → receipt → Zoho Books invoice → student gets WhatsApp confirmation → ledger balanced", tag: "100% accurate", color: C.green },
    { title: "Follow-Up Engine", desc: "Lead cold 48hrs → WhatsApp nudge → no reply 24hrs → email sequence → still cold → counselor alert", tag: "2x conversions", color: C.orange },
    { title: "Visa Workflow", desc: "Offer accepted → visa checklist created → doc reminders → interview prep scheduled → tracking to enrolled", tag: "35% faster", color: C.blue },
    { title: "Weekly Reports", desc: "Monday 9 AM → data pulled from CRM → PDF report → emailed to management → Slack summary to team", tag: "fully hands-off", color: C.red },
  ];
  return (
    <section id="automation" style={{ padding: "60px 20px 80px", background: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}30 31px, ${C.paperLines}30 32px)`, borderTop: `2px dashed ${C.paperLines}`, borderBottom: `2px dashed ${C.paperLines}` }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.red }}>★ the good stuff ★</div>
          <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>Workflows we <Hi color={C.yellowDark}>actually build</Hi></h2>
          <p style={{ fontFamily: BODY, fontSize: "clamp(16px, 3vw, 18px)", color: C.inkLight, maxWidth: "550px", lineHeight: 1.6, margin: "8px 0 36px" }}>Not templates. Not generic. Each one is designed around YOUR exact process.</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "18px" }}>
          {workflows.map((w, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <WobblyBox color={C.pencil} sw={1.5} fill={C.white} pad="24px">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
                  <h4 style={{ fontFamily: HAND, fontSize: "clamp(20px, 4vw, 24px)", fontWeight: 700, color: C.ink }}>{w.title}</h4>
                  <span style={{ fontFamily: HAND, fontSize: "12px", fontWeight: 700, color: w.color, background: `${w.color}15`, padding: "3px 10px", border: `1.5px solid ${w.color}40`, borderRadius: "2px", transform: "rotate(2deg)", display: "inline-block", whiteSpace: "nowrap" }}>{w.tag}</span>
                </div>
                <p style={{ fontFamily: BODY, fontSize: "clamp(13px, 2.5vw, 15px)", color: C.inkLight, lineHeight: 1.6, margin: 0 }}>{w.desc}</p>
              </WobblyBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ZohoSection() {
  const modules = [
    { name: "CRM", dept: "Sales", desc: "Leads, pipeline, deals, contact management, forecasting" },
    { name: "Books", dept: "Finance", desc: "Invoicing, GST, bank reconciliation, automated receipts" },
    { name: "Campaigns", dept: "Marketing", desc: "Email drips, segmentation, A/B testing, analytics" },
    { name: "Desk", dept: "Support", desc: "Tickets, SLA tracking, knowledge base, satisfaction surveys" },
    { name: "Analytics", dept: "Management", desc: "Cross-module dashboards, KPIs, scheduled reports" },
    { name: "Creator", dept: "Operations", desc: "Custom apps for doc collection, visa tracking, scheduling" },
    { name: "Flow", dept: "IT", desc: "App integrations, event-driven sync, data pipelines" },
    { name: "Sign", dept: "Legal", desc: "Digital signatures for enrollment, offer letters, consent" },
  ];
  const colors = [C.stickyYellow, C.stickyBlue, C.stickyPink, C.stickyGreen, C.stickyYellow, C.stickyBlue, C.stickyPink, C.stickyGreen];
  return (
    <section id="zoho" style={{ padding: "60px 20px 80px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: HAND, fontSize: "16px", color: C.green }}>~ the Zoho universe ~</div>
        <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>Every <Hi>department</Hi> covered.</h2>
        <p style={{ fontFamily: BODY, fontSize: "clamp(16px, 3vw, 18px)", color: C.inkLight, maxWidth: "500px", lineHeight: 1.6, margin: "8px 0 36px" }}>We implement the entire Zoho suite. Not just CRM — every tool, configured for your workflow.</p>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: "18px" }}>
        {modules.map((m, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <StickyNote color={colors[i]} rot={(i % 2 === 0 ? -1 : 1) * (1 + Math.random())}>
              <div style={{ fontFamily: HAND, fontSize: "11px", color: C.inkFaint, letterSpacing: "1px", textTransform: "uppercase", marginTop: "6px" }}>{m.dept}</div>
              <h4 style={{ fontFamily: HAND, fontSize: "clamp(20px, 4vw, 24px)", fontWeight: 700, color: C.ink, margin: "4px 0 6px" }}>Zoho {m.name}</h4>
              <p style={{ fontFamily: BODY, fontSize: "clamp(13px, 2.5vw, 14px)", color: C.inkLight, lineHeight: 1.5, margin: 0 }}>{m.desc}</p>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Clients() {
  const clients = ["Meridian Overseas", "GlobalPath Education", "StudyBridge", "ApexVisa Consultants", "EduNova International", "PathFinder Academy", "Horizon Study Abroad", "PrimeScholar Group", "UniConnect India", "VisaFirst Solutions", "Catalyst Learning", "TrueNorth Education"];
  return (
    <section id="clients" style={{ padding: "48px 20px", borderTop: `2px dashed ${C.paperLines}`, borderBottom: `2px dashed ${C.paperLines}` }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.blue, marginBottom: "6px" }}>~ people who trust us ~</div>
          <h3 style={{ fontFamily: HAND, fontSize: "clamp(28px, 5vw, 32px)", fontWeight: 700, color: C.ink, marginBottom: "28px" }}>our clients</h3>
        </Reveal>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          {clients.map((c, i) => (
            <Reveal key={i} delay={i * 0.025}>
              <WobblyBox color={C.pencil} sw={1.2} fill={C.white} pad="8px 18px">
                <span style={{ fontFamily: HAND, fontSize: "clamp(15px, 3vw, 18px)", fontWeight: 600, color: C.ink }}>{c}</span>
              </WobblyBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { text: "Valenza automated our entire lead pipeline. What took 3 staff members now runs on autopilot. Enrollment jumped 40%.", name: "Rohit Kapoor", role: "Director, Meridian Overseas", color: C.stickyYellow, rot: -2 },
    { text: "Every Facebook lead gets a WhatsApp within 30 seconds. We went from losing 60% of leads to converting 35%.", name: "Sneha Menon", role: "CEO, GlobalPath Education", color: C.stickyPink, rot: 1.5 },
    { text: "They set up Zoho CRM exactly how our visa team needed it. Custom modules, auto-reminders, doc tracking — delivered in 3 weeks.", name: "Amir Sheikh", role: "Operations Head, ApexVisa", color: C.stickyGreen, rot: -1 },
  ];
  return (
    <section style={{ padding: "60px 20px 80px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal><h2 style={{ fontFamily: HAND, fontSize: "clamp(32px, 6vw, 44px)", fontWeight: 700, color: C.ink, textAlign: "center" }}>Don&apos;t take our word. <Hi color={C.yellowDark}>Take theirs.</Hi></h2></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px", marginTop: "40px" }}>
        {quotes.map((q, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <StickyNote color={q.color} rot={q.rot} style={{ height: "100%" }}>
              <div style={{ fontFamily: HAND, fontSize: "36px", color: C.inkFaint, lineHeight: 1 }}>&quot;</div>
              <p style={{ fontFamily: BODY, fontSize: "clamp(14px, 2.5vw, 16px)", color: C.ink, lineHeight: 1.7, margin: "0 0 18px" }}>{q.text}</p>
              <div style={{ borderTop: `1.5px dashed ${C.inkFaint}40`, paddingTop: "10px" }}>
                <div style={{ fontFamily: HAND, fontSize: "clamp(17px, 3vw, 20px)", fontWeight: 700, color: C.ink }}>{q.name}</div>
                <div style={{ fontFamily: BODY, fontSize: "13px", color: C.inkFaint }}>{q.role}</div>
              </div>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { num: "1", title: "Audit", desc: "We map your current process, find every wasted hour, identify what to automate.", color: C.red },
    { num: "2", title: "Design", desc: "We architect the strategy — which tools, which workflows, what the end state looks like.", color: C.blue },
    { num: "3", title: "Build", desc: "We build every n8n workflow, configure Zoho, wire up integrations, and train your team.", color: C.green },
    { num: "4", title: "Scale", desc: "We monitor, optimize, and expand. New workflows as you grow. Ongoing support.", color: C.orange },
  ];
  return (
    <section style={{ padding: "60px 20px 80px", background: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}25 31px, ${C.paperLines}25 32px)`, borderTop: `2px dashed ${C.paperLines}`, borderBottom: `2px dashed ${C.paperLines}` }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal><h2 style={{ fontFamily: HAND, fontSize: "clamp(32px, 6vw, 44px)", fontWeight: 700, color: C.ink, textAlign: "center", marginBottom: "40px" }}>How it <Hi>works</Hi></h2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: "18px" }}>
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <WobblyBox color={s.color} sw={2} fill={C.white} pad="28px 22px">
                <DoodleCircle size={44} color={s.color} />
                <div style={{ fontFamily: HAND, fontSize: "28px", fontWeight: 700, color: s.color, marginTop: "-34px", marginLeft: "14px", position: "relative", zIndex: 1 }}>{s.num}</div>
                <h4 style={{ fontFamily: HAND, fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 700, color: C.ink, margin: "10px 0 6px" }}>{s.title}</h4>
                <p style={{ fontFamily: BODY, fontSize: "clamp(13px, 2.5vw, 15px)", color: C.inkLight, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </WobblyBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [field]: e.target.value }));
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus("sending"); setErrorMsg("");
    try {
      if (SUPABASE_URL.includes("YOUR-PROJECT")) {
        console.log("📋 Form submission (Supabase not configured yet):", form);
        setStatus("sent"); return;
      }
      const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${SUPABASE_ANON_KEY}`, "Prefer": "return=minimal" },
        body: JSON.stringify({ ...form, source: "website" }),
      });
      if (!res.ok) { const err = await res.json(); throw new Error(err.message || `Error ${res.status}`); }
      setStatus("sent");
    } catch (err) {
      const error = err as Error;
      setErrorMsg(error.message || "Something went wrong. Please try WhatsApp instead.");
      setStatus("error");
    }
  };
  const inputStyle: React.CSSProperties = { width: "100%", padding: "clamp(10px, 2vw, 14px) 14px", fontFamily: BODY, fontSize: "clamp(15px, 3vw, 17px)", border: `2px solid ${C.paperLines}`, background: C.paper, color: C.ink, outline: "none", boxSizing: "border-box", borderRadius: "2px", transition: "border-color 0.2s" };
  if (status === "sent") {
    return (
      <section id="contact" style={{ padding: "60px 20px 80px", maxWidth: "1100px", margin: "0 auto" }}>
        <StickyNote color={C.stickyGreen} rot={0} style={{ maxWidth: "500px", margin: "0 auto", textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: "44px", marginBottom: "10px" }}>✓</div>
          <h3 style={{ fontFamily: HAND, fontSize: "clamp(26px, 5vw, 32px)", fontWeight: 700, color: C.ink }}>Got it! We&apos;ll be in touch.</h3>
          <p style={{ fontFamily: BODY, fontSize: "16px", color: C.inkLight, margin: "10px 0 20px" }}>Usually within 2 hours. Or WhatsApp us now:</p>
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{ fontFamily: HAND, fontSize: "20px", fontWeight: 700, color: C.whatsapp, textDecoration: "none", border: `2px solid ${C.whatsapp}`, padding: "10px 24px", display: "inline-block" }}>Chat on WhatsApp →</a>
        </StickyNote>
      </section>
    );
  }
  return (
    <section id="contact" style={{ padding: "60px 20px 80px", maxWidth: "1100px", margin: "0 auto" }}>
      <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 5vw, 48px)", alignItems: "start" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.red }}>~ let&apos;s talk ~</div>
          <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px, 6vw, 44px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>Ready to stop<br />doing things<br /><Hi>manually?</Hi></h2>
          <p style={{ fontFamily: BODY, fontSize: "clamp(15px, 3vw, 17px)", color: C.inkLight, lineHeight: 1.7, margin: "14px 0 28px" }}>Tell us about your business. We&apos;ll audit your workflow for free.</p>
          {[
            { icon: "💬", label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210" },
            { icon: "📧", label: "Email", value: "hello@valenza.co", href: "mailto:hello@valenza.co" },
            { icon: "📍", label: "Based in", value: "Mumbai, India", href: undefined },
          ].map((c, i) => (
            <a key={i} href={c.href || "#"} target={c.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", marginBottom: "10px", textDecoration: "none", border: `1.5px dashed ${C.paperLines}`, background: "transparent", transition: "all 0.2s", borderRadius: "2px" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = C.stickyYellow; (e.currentTarget as HTMLAnchorElement).style.borderStyle = "solid"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.borderStyle = "dashed"; }}
            >
              <span style={{ fontSize: "20px" }}>{c.icon}</span>
              <div>
                <div style={{ fontFamily: HAND, fontSize: "12px", color: C.inkFaint, letterSpacing: "1px" }}>{c.label}</div>
                <div style={{ fontFamily: BODY, fontSize: "clamp(14px, 2.5vw, 16px)", color: C.ink }}>{c.value}</div>
              </div>
            </a>
          ))}
        </Reveal>
        <Reveal delay={0.12}>
          <WobblyBox color={C.blue} sw={2} fill={C.white} pad="clamp(20px, 4vw, 36px)">
            <h3 style={{ fontFamily: HAND, fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 700, color: C.ink, marginBottom: "20px" }}>Book your free audit</h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input type="text" required placeholder="your name" value={form.name} onChange={set("name")} style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue} onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              <input type="email" required placeholder="email" value={form.email} onChange={set("email")} style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue} onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              <input type="tel" placeholder="phone / whatsapp" value={form.phone} onChange={set("phone")} style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue} onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              <input type="text" placeholder="business name" value={form.business} onChange={set("business")} style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue} onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              <textarea required placeholder="what do you want to automate?" value={form.message} onChange={set("message")} rows={4} style={{ ...inputStyle, resize: "vertical", minHeight: "90px" }} onFocus={e => e.currentTarget.style.borderColor = C.blue} onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              {status === "error" && <div style={{ fontFamily: BODY, fontSize: "14px", color: C.red, padding: "8px 12px", background: `${C.red}10`, border: `1px solid ${C.red}30`, borderRadius: "2px" }}>{errorMsg}</div>}
              <WobblyBox color={C.blue} sw={2.2} fill={C.blue} pad="12px 28px" style={{ cursor: "pointer", textAlign: "center" }}>
                <button type="submit" disabled={status === "sending"} style={{ fontFamily: HAND, fontSize: "clamp(17px, 3vw, 20px)", fontWeight: 700, color: C.white, background: "none", border: "none", cursor: status === "sending" ? "wait" : "pointer", width: "100%", opacity: status === "sending" ? 0.7 : 1 }}>
                  {status === "sending" ? "sending..." : "send it over →"}
                </button>
              </WobblyBox>
              <p style={{ fontFamily: BODY, fontSize: "12px", color: C.inkFaint, textAlign: "center", margin: 0 }}>We respond within 2 hours (9 AM — 8 PM IST)</p>
            </form>
          </WobblyBox>
        </Reveal>
      </div>
    </section>
  );
}

function WhatsAppFloat() {
  return (
    <a href="https://wa.me/919876543210?text=Hi%20Valenza!%20I'd%20like%20to%20know%20about%20your%20automation%20services." target="_blank" rel="noopener noreferrer"
      style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 99, width: "56px", height: "56px", background: C.whatsapp, border: `3px solid ${C.ink}`, boxShadow: "3px 3px 0px #2C2C2C", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", textDecoration: "none", transition: "all 0.2s", borderRadius: "50%" }}
      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.1) rotate(-5deg)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "none"; }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "40px 20px 20px", borderTop: `2px dashed ${C.paperLines}` }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "28px", marginBottom: "28px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
              <DoodleCircle size={28} color={C.blue} sw={2} />
              <span style={{ fontFamily: HAND, fontSize: "20px", fontWeight: 700, color: C.ink, marginLeft: "-20px", position: "relative" }}>V</span>
              <span style={{ fontFamily: HAND, fontSize: "20px", fontWeight: 700, color: C.ink, marginLeft: "8px" }}>Valenza</span>
            </div>
            <p style={{ fontFamily: BODY, fontSize: "14px", color: C.inkFaint, lineHeight: 1.6, maxWidth: "260px" }}>Automation-first consultancy. We build systems that replace busywork.</p>
          </div>
          <div style={{ display: "flex", gap: "clamp(24px, 5vw, 48px)", flexWrap: "wrap" }}>
            {[
              { t: "Services", links: ["n8n Automation", "Zoho CRM", "WhatsApp Bots", "Lead Capture", "Integrations"] },
              { t: "Company", links: ["About", "Clients", "Process", "Contact", "Blog"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontFamily: HAND, fontSize: "17px", fontWeight: 700, color: C.blue, marginBottom: "10px" }}>{col.t}</h4>
                {col.links.map((l, j) => (
                  <div key={j} style={{ fontFamily: BODY, fontSize: "14px", color: C.inkLight, padding: "2px 0", cursor: "pointer" }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.color = C.blue}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.color = C.inkLight}
                  >{l}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: `1.5px dashed ${C.paperLines}`, paddingTop: "14px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
          <span style={{ fontFamily: BODY, fontSize: "13px", color: C.inkFaint }}>© 2026 Valenza. Sketched with love.</span>
          <div style={{ display: "flex", gap: "16px" }}>
            {["Privacy", "Terms"].map((l, i) => <span key={i} style={{ fontFamily: BODY, fontSize: "13px", color: C.inkFaint, cursor: "pointer" }}>{l}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ background: C.paper, minHeight: "100vh", overflowX: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Patrick+Hand&family=Architects+Daughter&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${C.yellowDark}; color: ${C.ink}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${C.paper}; }
        ::-webkit-scrollbar-thumb { background: ${C.paperLines}; border-radius: 4px; }
        input::placeholder, textarea::placeholder { color: ${C.inkFaint}; font-family: ${BODY}; }
        .nav-desktop { display: flex !important; }
        .nav-hamburger { display: none !important; }
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .hero-sticky { display: none !important; }
          .hero-margin-line { display: none !important; }
        }
        @media (max-width: 600px) {
          .hero-stats { flex-wrap: wrap; }
          .footer-grid { flex-direction: column; }
        }
      `}</style>
      <Nav />
      <Hero />
      <Services />
      <AutomationDetail />
      <ZohoSection />
      <Clients />
      <Testimonials />
      <Process />
      <Contact />
      <WhatsAppFloat />
      <Footer />
    </div>
  );
}
