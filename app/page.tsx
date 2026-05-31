"use client";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";

// ─────────────────────────────────────────────────────────────
// VALENZA — Enhanced Production Website
// ─────────────────────────────────────────────────────────────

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
  purple: "#9C6FE4",
};

const HAND = "'Caveat', cursive";
const BODY = "'Patrick Hand', cursive";
const WA = "917463899559";
const EMAIL = "gdfazal.aries@gmail.com";

// ─────────────────────────────────────────────────────────────
// SVG UTILITIES
// ─────────────────────────────────────────────────────────────

function wb(x: number, y: number, v = 1.2): [number, number] {
  return [x + (Math.random() - 0.5) * v, y + (Math.random() - 0.5) * v];
}

function WobblyBox({
  children, color = C.pencil, sw = 1.8, fill = "none", pad = "24px", style = {}, onClick,
}: {
  children: React.ReactNode; color?: string; sw?: number; fill?: string;
  pad?: string; style?: React.CSSProperties; onClick?: () => void;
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
    <div style={{ position: "relative", ...style }} onClick={onClick}>
      <svg viewBox="-2 -2 104 104" preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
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

// ─────────────────────────────────────────────────────────────
// ANIMATION UTILITIES
// ─────────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, style = {} }: {
  children: React.ReactNode; delay?: number; style?: React.CSSProperties;
}) {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : "translateY(24px)",
      transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`, ...style,
    }}>{children}</div>
  );
}

function TypeWriter({ texts, speed = 75, pause = 2200 }: { texts: string[]; speed?: number; pause?: number }) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = texts[idx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (display.length < current.length) {
        timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), speed / 2);
      } else {
        setDeleting(false);
        setIdx(i => (i + 1) % texts.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, texts, speed, pause]);
  return (
    <span>
      {display}
      <span style={{
        display: "inline-block", width: "3px", height: "0.85em",
        background: C.blue, marginLeft: "3px", verticalAlign: "middle",
        animation: "blink 1s step-end infinite",
      }} />
    </span>
  );
}

function CountUp({ end, suffix = "", duration = 1800 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) setStarted(true);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const progress = Math.min((Date.now() - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function Hi({ children, color = C.yellow }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{
      background: `linear-gradient(180deg, transparent 55%, ${color} 55%, ${color} 90%, transparent 90%)`,
      padding: "0 4px",
    }}>{children}</span>
  );
}

function StickyNote({ children, color = C.stickyYellow, rot = 0, style: sx = {} }: {
  children: React.ReactNode; color?: string; rot?: number; style?: React.CSSProperties;
}) {
  return (
    <div style={{
      background: color, padding: "24px 20px", transform: `rotate(${rot}deg)`,
      boxShadow: "2px 4px 12px rgba(0,0,0,0.1)", position: "relative",
      transition: "transform 0.3s ease", ...sx,
    }}
      onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = `rotate(${rot * 0.3}deg) scale(1.03)`}
      onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = `rotate(${rot}deg)`}
    >
      <div style={{
        position: "absolute", top: "-8px", left: "50%", transform: "translateX(-50%)",
        width: "60px", height: "18px", background: C.tape, borderRadius: "2px",
        border: "1px solid rgba(200,180,100,0.3)",
      }} />
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MARQUEE
// ─────────────────────────────────────────────────────────────

function Marquee({ items }: { items: string[] }) {
  return (
    <div style={{ overflow: "hidden", position: "relative", padding: "4px 0" }}>
      <div style={{
        display: "flex", gap: "32px",
        animation: "marquee 28s linear infinite",
        width: "max-content",
      }}>
        {[...items, ...items].map((item, i) => (
          <WobblyBox key={i} color={C.pencil} sw={1.2} fill={C.white} pad="6px 18px">
            <span style={{ fontFamily: HAND, fontSize: "16px", fontWeight: 600, color: C.ink, whiteSpace: "nowrap" }}>
              {item}
            </span>
          </WobblyBox>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const h = () => {
      setScrolled(window.scrollY > 30);
      const sections = ["services", "automation", "zoho", "clients", "pricing", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const links = ["services", "automation", "zoho", "clients", "pricing", "contact"];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? "10px 24px" : "16px 24px",
        background: scrolled ? C.paper + "F8" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `2px dashed ${C.paperLines}` : "none",
        transition: "all 0.3s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", zIndex: 110, cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <DoodleCircle size={32} color={C.blue} sw={2.5} />
          <span style={{ fontFamily: HAND, fontSize: "24px", fontWeight: 700, color: C.ink, marginLeft: "-24px", position: "relative" }}>V</span>
          <span style={{ fontFamily: HAND, fontSize: "22px", fontWeight: 700, color: C.ink, marginLeft: "8px" }}>Valenza</span>
        </div>

        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {links.map(id => (
            <span key={id} onClick={() => go(id)} style={{
              fontFamily: BODY, fontSize: "16px", cursor: "pointer", transition: "color 0.2s",
              textTransform: "capitalize", position: "relative",
              color: active === id ? C.blue : C.inkLight,
              borderBottom: active === id ? `2px solid ${C.blue}` : "2px solid transparent",
              paddingBottom: "2px",
            }}
              onMouseEnter={e => (e.currentTarget as HTMLSpanElement).style.color = C.blue}
              onMouseLeave={e => (e.currentTarget as HTMLSpanElement).style.color = active === id ? C.blue : C.inkLight}
            >{id}</span>
          ))}
          <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: HAND, fontSize: "16px", fontWeight: 700, color: C.whatsapp,
            textDecoration: "none", padding: "6px 16px", border: `2px solid ${C.whatsapp}`,
            borderRadius: "4px", transition: "all 0.2s",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = C.whatsapp; (e.currentTarget as HTMLAnchorElement).style.color = C.white; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = C.whatsapp; }}
          >WhatsApp us!</a>
        </div>

        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px", zIndex: 110,
        }}>
          <div style={{ width: "26px", display: "flex", flexDirection: "column", gap: menuOpen ? "0" : "6px", transition: "all 0.3s" }}>
            <div style={{ width: "26px", height: "3px", background: C.ink, borderRadius: "2px", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }} />
            <div style={{ width: "26px", height: "3px", background: C.ink, borderRadius: "2px", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: "26px", height: "3px", background: C.ink, borderRadius: "2px", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }} />
          </div>
        </button>
      </nav>

      <div style={{
        position: "fixed", inset: 0, zIndex: 105, background: C.paper,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "28px",
        opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none", transition: "opacity 0.3s",
      }}>
        {links.map((id, i) => (
          <span key={id} onClick={() => go(id)} style={{
            fontFamily: HAND, fontSize: "38px", fontWeight: 700, color: C.ink,
            cursor: "pointer", textTransform: "capitalize",
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transition: `all 0.4s ease ${i * 0.055}s`,
          }}>{id}</span>
        ))}
        <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" style={{
          fontFamily: HAND, fontSize: "22px", fontWeight: 700, color: C.white,
          textDecoration: "none", padding: "14px 36px", background: C.whatsapp,
          border: `3px solid ${C.ink}`, marginTop: "8px",
          transform: menuOpen ? "translateY(0)" : "translateY(20px)",
          opacity: menuOpen ? 1 : 0, transition: "all 0.4s ease 0.33s",
        }}>WhatsApp us!</a>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────

function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const automations = ["n8n workflows", "Zoho CRM", "WhatsApp bots", "lead pipelines", "payment systems"];

  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "100px 24px 60px", maxWidth: "1100px", margin: "0 auto", position: "relative",
    }}>
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}40 31px, ${C.paperLines}40 32px)`,
        backgroundSize: "100% 32px",
      }} />
      <div className="hero-margin-line" style={{
        position: "absolute", left: "64px", top: 0, bottom: 0, width: "2px", background: `${C.red}28`, zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "clamp(13px,3vw,16px)", color: C.blue, transform: "rotate(-1.5deg)", marginBottom: "4px" }}>
            ★ Pune&apos;s automation consultancy
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 style={{
            fontFamily: HAND, fontSize: "clamp(38px, 8.5vw, 82px)",
            fontWeight: 700, color: C.ink, lineHeight: 1.02, margin: "4px 0 0",
          }}>
            We automate your<br />
            <Hi color={C.yellowDark}>
              <TypeWriter texts={automations} />
            </Hi>
            <br />
            <span style={{ color: C.inkLight }}>so your team</span>
            <br />
            <span style={{ position: "relative", display: "inline-block" }}>
              can actually think.
              <WobblyUnderline color={C.red} w="100%" h={10} />
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p style={{
            fontFamily: BODY, fontSize: "clamp(16px,3vw,20px)", color: C.inkLight,
            lineHeight: 1.7, maxWidth: "520px", margin: "24px 0 32px",
          }}>
            Valenza wires up your n8n workflows, Zoho CRM, WhatsApp bots,
            and payment systems — so your team stops doing the same thing twice.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <WobblyBox color={C.blue} sw={2.2} fill={C.blue} pad="12px 28px"
              style={{ cursor: "pointer" }} onClick={() => go("contact")}>
              <span style={{ fontFamily: HAND, fontSize: "clamp(17px,3vw,20px)", fontWeight: 700, color: C.white }}>
                Book a free audit →
              </span>
            </WobblyBox>
            <span onClick={() => go("services")} style={{
              fontFamily: BODY, fontSize: "clamp(15px,3vw,18px)", color: C.blue,
              cursor: "pointer", borderBottom: `2px dashed ${C.blue}`, paddingBottom: "2px",
            }}>see what we do</span>
          </div>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="hero-stats" style={{ display: "flex", gap: "clamp(24px,5vw,48px)", marginTop: "52px" }}>
            {[
              { end: 50, suffix: "+", label: "workflows built" },
              { end: 12, suffix: "", label: "happy clients" },
              { end: 3, suffix: "x", label: "avg efficiency gain" },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: HAND, fontSize: "clamp(30px,5.5vw,40px)", fontWeight: 700, color: C.ink }}>
                  <CountUp end={s.end} suffix={s.suffix} />
                </div>
                <div style={{ fontFamily: BODY, fontSize: "clamp(12px,2.5vw,14px)", color: C.inkFaint }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="hero-sticky" style={{ position: "absolute", right: "3%", bottom: "14%", transform: "rotate(4deg)" }}>
        <StickyNote color={C.stickyYellow} rot={3}>
          <div style={{ fontFamily: HAND, fontSize: "clamp(13px,2vw,16px)", color: C.ink, lineHeight: 1.5 }}>
            &quot;Stop copying data<br />between 5 tabs<br />every morning&quot;<br />
            <span style={{ fontSize: "clamp(11px,1.5vw,13px)", color: C.inkFaint }}>— every client ever</span>
          </div>
        </StickyNote>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────

function Services() {
  const services = [
    { title: "n8n Automation", desc: "Custom workflows that connect your apps, move data, send messages, and run your operations on autopilot.", icon: "⚡", color: C.stickyYellow, rot: -2 },
    { title: "Zoho CRM Setup", desc: "Full Zoho ecosystem — CRM, Books, Campaigns, Desk, Analytics. Configured for your exact team.", icon: "📊", color: C.stickyBlue, rot: 1 },
    { title: "WhatsApp Bots", desc: "Auto-welcome leads, send follow-ups, appointment reminders, payment confirmations via WATI or Twilio.", icon: "💬", color: C.stickyGreen, rot: -1 },
    { title: "Lead Management", desc: "Capture from Facebook, Instagram, website, WhatsApp. Score, assign, nurture — automatically.", icon: "📥", color: C.stickyPink, rot: 2 },
    { title: "Payment Integration", desc: "Razorpay checkout → auto-receipt → Zoho Books invoice → client notified → ledger updated. Zero manual.", icon: "💰", color: C.stickyYellow, rot: -1.5 },
    { title: "Custom Dashboards", desc: "Live KPI dashboards for pipeline, revenue, and performance. Auto-generated PDF reports every Monday.", icon: "📈", color: C.stickyBlue, rot: 1.5 },
  ];

  return (
    <section id="services" style={{ padding: "80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: HAND, fontSize: "16px", color: C.blue }}>~ what we do ~</div>
        <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px,6vw,52px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>
          Our <Hi>services</Hi>
        </h2>
        <p style={{ fontFamily: BODY, fontSize: "clamp(16px,3vw,18px)", color: C.inkLight, maxWidth: "480px", lineHeight: 1.6, margin: "8px 0 40px" }}>
          Everything your business needs to stop doing things the hard way.
        </p>
      </Reveal>
      <div className="grid-services" style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 310px), 1fr))", gap: "24px",
      }}>
        {services.map((s, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <StickyNote color={s.color} rot={s.rot} style={{ height: "100%" }}>
              <div style={{ fontSize: "30px", marginBottom: "10px", marginTop: "8px" }}>{s.icon}</div>
              <h3 style={{ fontFamily: HAND, fontSize: "clamp(21px,4vw,26px)", fontWeight: 700, color: C.ink, marginBottom: "6px" }}>{s.title}</h3>
              <p style={{ fontFamily: BODY, fontSize: "clamp(14px,2.5vw,15px)", color: C.inkLight, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// AUTOMATION DETAIL
// ─────────────────────────────────────────────────────────────

function AutomationDetail() {
  const workflows = [
    { title: "Lead Capture → CRM", desc: "Facebook ad → Zoho CRM in 60 sec → assigned to rep → WhatsApp welcome sent", tag: "saves 4 hrs/day", color: C.red },
    { title: "Application Tracker", desc: "Student uploads docs → status auto-updates → counselor notified → deadline reminders fire", tag: "zero missed deadlines", color: C.blue },
    { title: "Payment Pipeline", desc: "Razorpay payment → receipt → Zoho Books invoice → client gets WhatsApp → ledger balanced", tag: "100% accurate", color: C.green },
    { title: "Follow-Up Engine", desc: "Lead cold 48hrs → WhatsApp nudge → no reply 24hrs → email sequence → still cold → alert", tag: "2x conversions", color: C.orange },
    { title: "Visa Workflow", desc: "Offer accepted → checklist created → doc reminders → interview prep scheduled → enrolled", tag: "35% faster", color: C.blue },
    { title: "Weekly Reports", desc: "Monday 9 AM → CRM data pulled → PDF report → emailed to management → Slack summary", tag: "fully hands-off", color: C.red },
  ];

  return (
    <section id="automation" style={{
      padding: "80px 24px",
      background: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}30 31px, ${C.paperLines}30 32px)`,
      borderTop: `2px dashed ${C.paperLines}`, borderBottom: `2px dashed ${C.paperLines}`,
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.red }}>★ the good stuff ★</div>
          <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px,6vw,48px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>
            Workflows we <Hi color={C.yellowDark}>actually build</Hi>
          </h2>
          <p style={{ fontFamily: BODY, fontSize: "clamp(16px,3vw,18px)", color: C.inkLight, maxWidth: "540px", lineHeight: 1.6, margin: "8px 0 36px" }}>
            Not templates. Not generic. Each one is designed around your exact process.
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "18px" }}>
          {workflows.map((w, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <WobblyBox color={C.pencil} sw={1.5} fill={C.white} pad="24px">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
                  <h4 style={{ fontFamily: HAND, fontSize: "clamp(19px,4vw,23px)", fontWeight: 700, color: C.ink }}>{w.title}</h4>
                  <span style={{
                    fontFamily: HAND, fontSize: "12px", fontWeight: 700, color: w.color,
                    background: `${w.color}15`, padding: "3px 10px",
                    border: `1.5px solid ${w.color}40`, borderRadius: "2px",
                    transform: "rotate(2deg)", display: "inline-block", whiteSpace: "nowrap",
                  }}>{w.tag}</span>
                </div>
                <p style={{ fontFamily: BODY, fontSize: "clamp(13px,2.5vw,14px)", color: C.inkLight, lineHeight: 1.6, margin: 0 }}>{w.desc}</p>
              </WobblyBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// ZOHO
// ─────────────────────────────────────────────────────────────

function ZohoSection() {
  const modules = [
    { name: "CRM", dept: "Sales", desc: "Leads, pipeline, deals, contact management, forecasting" },
    { name: "Books", dept: "Finance", desc: "Invoicing, GST, bank reconciliation, automated receipts" },
    { name: "Campaigns", dept: "Marketing", desc: "Email drips, segmentation, A/B testing, analytics" },
    { name: "Desk", dept: "Support", desc: "Tickets, SLA tracking, knowledge base, CSAT surveys" },
    { name: "Analytics", dept: "Management", desc: "Cross-module dashboards, KPIs, scheduled reports" },
    { name: "Creator", dept: "Operations", desc: "Custom apps for doc collection, visa tracking, scheduling" },
    { name: "Flow", dept: "IT", desc: "App integrations, event-driven sync, data pipelines" },
    { name: "Sign", dept: "Legal", desc: "Digital signatures for enrollment, offer letters, consent" },
  ];
  const colors = [C.stickyYellow, C.stickyBlue, C.stickyPink, C.stickyGreen, C.stickyYellow, C.stickyBlue, C.stickyPink, C.stickyGreen];

  return (
    <section id="zoho" style={{ padding: "80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: HAND, fontSize: "16px", color: C.green }}>~ the Zoho universe ~</div>
        <h2 style={{ fontFamily: HAND, fontSize: "clamp(32px,6vw,48px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>
          Every <Hi>department</Hi> covered.
        </h2>
        <p style={{ fontFamily: BODY, fontSize: "clamp(16px,3vw,18px)", color: C.inkLight, maxWidth: "500px", lineHeight: 1.6, margin: "8px 0 36px" }}>
          We implement the entire Zoho suite — not just CRM, every tool configured for your workflow.
        </p>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: "18px" }}>
        {modules.map((m, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <StickyNote color={colors[i]} rot={(i % 2 === 0 ? -1 : 1) * (0.8 + (i % 3) * 0.4)}>
              <div style={{ fontFamily: HAND, fontSize: "11px", color: C.inkFaint, letterSpacing: "1px", textTransform: "uppercase", marginTop: "6px" }}>{m.dept}</div>
              <h4 style={{ fontFamily: HAND, fontSize: "clamp(19px,4vw,23px)", fontWeight: 700, color: C.ink, margin: "4px 0 6px" }}>Zoho {m.name}</h4>
              <p style={{ fontFamily: BODY, fontSize: "clamp(13px,2.5vw,14px)", color: C.inkLight, lineHeight: 1.5, margin: 0 }}>{m.desc}</p>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// CLIENTS
// ─────────────────────────────────────────────────────────────

function Clients() {
  const clients = ["Meridian Overseas", "GlobalPath Education", "StudyBridge", "ApexVisa Consultants", "EduNova International", "PathFinder Academy", "Horizon Study Abroad", "PrimeScholar Group", "UniConnect India", "VisaFirst Solutions", "Catalyst Learning", "TrueNorth Education"];

  return (
    <section id="clients" style={{
      padding: "56px 0", borderTop: `2px dashed ${C.paperLines}`, borderBottom: `2px dashed ${C.paperLines}`,
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center", padding: "0 24px", marginBottom: "28px" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.blue, marginBottom: "6px" }}>~ people who trust us ~</div>
          <h3 style={{ fontFamily: HAND, fontSize: "clamp(26px,5vw,32px)", fontWeight: 700, color: C.ink }}>our clients</h3>
        </Reveal>
      </div>
      <Marquee items={clients} />
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// TESTIMONIALS
// ─────────────────────────────────────────────────────────────

function Testimonials() {
  const quotes = [
    { text: "Valenza automated our entire lead pipeline. What took 3 staff members now runs on autopilot. Enrollment jumped 40%.", name: "Rohit Kapoor", role: "Director, Meridian Overseas", color: C.stickyYellow, rot: -2 },
    { text: "Every Facebook lead gets a WhatsApp within 30 seconds. We went from losing 60% of leads to converting 35%.", name: "Sneha Menon", role: "CEO, GlobalPath Education", color: C.stickyPink, rot: 1.5 },
    { text: "They set up Zoho CRM exactly how our visa team needed it. Custom modules, auto-reminders, doc tracking — 3 weeks.", name: "Amir Sheikh", role: "Operations Head, ApexVisa", color: C.stickyGreen, rot: -1 },
  ];

  return (
    <section style={{ padding: "80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal>
        <h2 style={{ fontFamily: HAND, fontSize: "clamp(30px,6vw,44px)", fontWeight: 700, color: C.ink, textAlign: "center" }}>
          Don&apos;t take our word. <Hi color={C.yellowDark}>Take theirs.</Hi>
        </h2>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,300px),1fr))", gap: "24px", marginTop: "40px" }}>
        {quotes.map((q, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <StickyNote color={q.color} rot={q.rot} style={{ height: "100%" }}>
              <div style={{ fontFamily: HAND, fontSize: "36px", color: C.inkFaint, lineHeight: 1 }}>&quot;</div>
              <p style={{ fontFamily: BODY, fontSize: "clamp(14px,2.5vw,15px)", color: C.ink, lineHeight: 1.7, margin: "0 0 18px" }}>{q.text}</p>
              <div style={{ borderTop: `1.5px dashed ${C.inkFaint}40`, paddingTop: "10px" }}>
                <div style={{ fontFamily: HAND, fontSize: "clamp(17px,3vw,20px)", fontWeight: 700, color: C.ink }}>{q.name}</div>
                <div style={{ fontFamily: BODY, fontSize: "13px", color: C.inkFaint }}>{q.role}</div>
              </div>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// PROCESS
// ─────────────────────────────────────────────────────────────

function Process() {
  const steps = [
    { num: "1", title: "Audit", desc: "We map your current process, find every wasted hour, identify what to automate. Free, no commitment.", color: C.red },
    { num: "2", title: "Design", desc: "We architect the strategy — which tools, which workflows, what the end state looks like.", color: C.blue },
    { num: "3", title: "Build", desc: "We build every workflow, configure Zoho, wire up integrations, and train your team. 1–3 weeks.", color: C.green },
    { num: "4", title: "Scale", desc: "We monitor, optimise, and expand. New workflows as you grow. Ongoing support.", color: C.orange },
  ];

  return (
    <section style={{
      padding: "80px 24px",
      background: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}25 31px, ${C.paperLines}25 32px)`,
      borderTop: `2px dashed ${C.paperLines}`, borderBottom: `2px dashed ${C.paperLines}`,
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <h2 style={{ fontFamily: HAND, fontSize: "clamp(30px,6vw,44px)", fontWeight: 700, color: C.ink, textAlign: "center", marginBottom: "40px" }}>
            How it <Hi>works</Hi>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,230px),1fr))", gap: "18px" }}>
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <WobblyBox color={s.color} sw={2} fill={C.white} pad="28px 22px">
                <DoodleCircle size={44} color={s.color} />
                <div style={{ fontFamily: HAND, fontSize: "28px", fontWeight: 700, color: s.color, marginTop: "-34px", marginLeft: "14px", position: "relative", zIndex: 1 }}>{s.num}</div>
                <h4 style={{ fontFamily: HAND, fontSize: "clamp(21px,4vw,27px)", fontWeight: 700, color: C.ink, margin: "10px 0 6px" }}>{s.title}</h4>
                <p style={{ fontFamily: BODY, fontSize: "clamp(13px,2.5vw,14px)", color: C.inkLight, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </WobblyBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// PRICING
// ─────────────────────────────────────────────────────────────

function Pricing() {
  const go = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  const plans = [
    {
      name: "Free Audit",
      price: "₹0",
      period: "one-time",
      color: C.stickyBlue,
      rot: -1.5,
      tag: "",
      desc: "Start here. We analyse your current operations and hand you an automation roadmap — no commitment.",
      features: ["45-min discovery call", "Process mapping", "Automation opportunity report", "Tool recommendations", "No strings attached"],
      cta: "Book your audit",
    },
    {
      name: "Build",
      price: "₹25K+",
      period: "per project",
      color: C.stickyYellow,
      rot: 0,
      tag: "most popular",
      desc: "We implement your automations from scratch. Fixed scope, fixed timeline, full handover + training.",
      features: ["Everything in Audit", "n8n or Zoho implementation", "WhatsApp bot setup", "1–3 week delivery", "2 weeks post-launch support", "Team training session"],
      cta: "Get a quote",
    },
    {
      name: "Scale",
      price: "₹15K",
      period: "/ month",
      color: C.stickyGreen,
      rot: 1.5,
      tag: "",
      desc: "For businesses that want to keep automating. New workflows every month, priority support, and ongoing optimisation.",
      features: ["Everything in Build", "2 new workflows / month", "Priority WhatsApp support", "Monthly performance review", "Unlimited tweaks", "Dedicated Slack channel"],
      cta: "Let's talk",
    },
  ];

  return (
    <section id="pricing" style={{ padding: "80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <Reveal>
        <div style={{ fontFamily: HAND, fontSize: "16px", color: C.purple }}>~ transparent pricing ~</div>
        <h2 style={{ fontFamily: HAND, fontSize: "clamp(30px,6vw,48px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>
          Simple, honest <Hi color={C.stickyPink}>packages</Hi>
        </h2>
        <p style={{ fontFamily: BODY, fontSize: "clamp(15px,3vw,18px)", color: C.inkLight, maxWidth: "480px", lineHeight: 1.6, margin: "8px 0 40px" }}>
          No surprise invoices. No bloated retainers. Just results.
        </p>
      </Reveal>
      <div className="pricing-grid" style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
        gap: "28px", alignItems: "start",
      }}>
        {plans.map((p, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <StickyNote color={p.color} rot={p.rot} style={{ height: "100%", position: "relative" }}>
              {p.tag && (
                <div style={{
                  position: "absolute", top: "14px", right: "14px",
                  fontFamily: HAND, fontSize: "12px", fontWeight: 700, color: C.white,
                  background: C.orange, padding: "3px 10px", borderRadius: "2px",
                  transform: "rotate(3deg)",
                }}>{p.tag}</div>
              )}
              <div style={{ fontFamily: HAND, fontSize: "clamp(20px,4vw,24px)", fontWeight: 700, color: C.inkLight, marginTop: "6px" }}>{p.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px", margin: "6px 0 4px" }}>
                <span style={{ fontFamily: HAND, fontSize: "clamp(30px,6vw,38px)", fontWeight: 700, color: C.ink }}>{p.price}</span>
                <span style={{ fontFamily: BODY, fontSize: "14px", color: C.inkFaint }}>{p.period}</span>
              </div>
              <p style={{ fontFamily: BODY, fontSize: "clamp(13px,2.5vw,14px)", color: C.inkLight, lineHeight: 1.6, margin: "8px 0 16px" }}>{p.desc}</p>
              <div style={{ borderTop: `1.5px dashed ${C.inkFaint}40`, paddingTop: "14px", marginBottom: "20px" }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <span style={{ color: C.green, fontFamily: HAND, fontSize: "16px" }}>✓</span>
                    <span style={{ fontFamily: BODY, fontSize: "clamp(13px,2.5vw,14px)", color: C.inkLight }}>{f}</span>
                  </div>
                ))}
              </div>
              <WobblyBox color={C.ink} sw={2} fill={C.ink} pad="10px 24px"
                style={{ cursor: "pointer", textAlign: "center" }} onClick={go}>
                <span style={{ fontFamily: HAND, fontSize: "18px", fontWeight: 700, color: C.paper }}>
                  {p.cta} →
                </span>
              </WobblyBox>
            </StickyNote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    { q: "How long does a typical project take?", a: "Most Build projects take 1–3 weeks from kickoff to handover. Simple single-workflow automations can be done in 3–5 days. Complex Zoho + n8n + WhatsApp full-stack builds run 3–4 weeks." },
    { q: "Do you work with businesses outside Pune?", a: "Yes — 100% remote. We have clients across India. Everything from discovery to delivery happens over Zoom, WhatsApp, and shared docs. Location is never a constraint." },
    { q: "What's the minimum budget for a project?", a: "Our smallest standalone projects start at ₹15,000 (a single n8n workflow or basic WhatsApp bot). Full implementations start at ₹25,000. We'll always give you a clear scope before any commitment." },
    { q: "Do you provide training after handover?", a: "Always. Every project includes a training session where we walk your team through the system, explain how to monitor it, and show you how to make small changes yourself." },
    { q: "What if something breaks after launch?", a: "Build projects include 2 weeks of post-launch support. For ongoing coverage, Scale retainer clients get priority WhatsApp support and unlimited tweaks. Ad-hoc fixes are also available." },
    { q: "Which tools do you specialise in?", a: "n8n (self-hosted and cloud), the full Zoho suite, WATI and Twilio for WhatsApp, Razorpay, Supabase, and custom API integrations. If it has an API, we can connect it." },
    { q: "Do you sign NDAs?", a: "Yes, always and without hesitation. We understand you're sharing sensitive business information. An NDA is standard practice for us before any project discussion." },
  ];

  return (
    <section style={{
      padding: "80px 24px",
      background: `repeating-linear-gradient(transparent, transparent 31px, ${C.paperLines}20 31px, ${C.paperLines}20 32px)`,
      borderTop: `2px dashed ${C.paperLines}`,
    }}>
      <div style={{ maxWidth: "780px", margin: "0 auto" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.blue, textAlign: "center" }}>~ common questions ~</div>
          <h2 style={{ fontFamily: HAND, fontSize: "clamp(30px,6vw,44px)", fontWeight: 700, color: C.ink, textAlign: "center", marginBottom: "40px" }}>
            Got <Hi>questions?</Hi>
          </h2>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <WobblyBox color={open === i ? C.blue : C.pencil} sw={open === i ? 2 : 1.5}
                fill={C.white} pad="0" style={{ cursor: "pointer", transition: "all 0.2s" }}
                onClick={() => setOpen(open === i ? null : i)}>
                <div style={{ padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                  <span style={{ fontFamily: HAND, fontSize: "clamp(17px,3vw,20px)", fontWeight: 700, color: open === i ? C.blue : C.ink }}>
                    {faq.q}
                  </span>
                  <span style={{
                    fontFamily: HAND, fontSize: "22px", color: open === i ? C.blue : C.inkFaint,
                    transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.3s", flexShrink: 0,
                  }}>+</span>
                </div>
                {open === i && (
                  <div style={{ padding: "0 22px 18px", borderTop: `1.5px dashed ${C.paperLines}` }}>
                    <p style={{ fontFamily: BODY, fontSize: "clamp(14px,2.5vw,16px)", color: C.inkLight, lineHeight: 1.7, margin: "14px 0 0" }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </WobblyBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const set = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [f]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setStatus("sent");
    } catch (err) {
      const error = err as Error;
      setErrorMsg(error.message || "Something went wrong. Please try WhatsApp instead.");
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "clamp(10px,2vw,13px) 14px",
    fontFamily: BODY, fontSize: "clamp(15px,3vw,16px)",
    border: `2px solid ${C.paperLines}`, background: C.paper,
    color: C.ink, outline: "none", boxSizing: "border-box",
    borderRadius: "2px", transition: "border-color 0.2s",
  };

  if (status === "sent") {
    return (
      <section id="contact" style={{ padding: "80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        <StickyNote color={C.stickyGreen} rot={0} style={{ maxWidth: "500px", margin: "0 auto", textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: "48px", marginBottom: "10px" }}>✓</div>
          <h3 style={{ fontFamily: HAND, fontSize: "clamp(24px,5vw,30px)", fontWeight: 700, color: C.ink }}>Got it! We&apos;ll be in touch.</h3>
          <p style={{ fontFamily: BODY, fontSize: "16px", color: C.inkLight, margin: "10px 0 24px" }}>
            Usually within 2 hours. Want to skip the wait?
          </p>
          <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: HAND, fontSize: "20px", fontWeight: 700, color: C.whatsapp,
            textDecoration: "none", border: `2px solid ${C.whatsapp}`, padding: "10px 28px", display: "inline-block",
          }}>Chat on WhatsApp →</a>
        </StickyNote>
      </section>
    );
  }

  return (
    <section id="contact" style={{ padding: "80px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px,5vw,56px)", alignItems: "start" }}>
        <Reveal>
          <div style={{ fontFamily: HAND, fontSize: "16px", color: C.red }}>~ let&apos;s talk ~</div>
          <h2 style={{ fontFamily: HAND, fontSize: "clamp(30px,6vw,44px)", fontWeight: 700, color: C.ink, lineHeight: 1.05 }}>
            Ready to stop<br />doing things<br /><Hi>manually?</Hi>
          </h2>
          <p style={{ fontFamily: BODY, fontSize: "clamp(15px,3vw,16px)", color: C.inkLight, lineHeight: 1.7, margin: "14px 0 28px" }}>
            Tell us about your business. We&apos;ll audit your workflow for free and show you exactly what&apos;s possible.
          </p>
          {[
            { icon: "💬", label: "WhatsApp", value: "+91 74638 99559", href: `https://wa.me/${WA}` },
            { icon: "📧", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
            { icon: "📍", label: "Based in", value: "Pune, India", href: undefined },
            { icon: "🕐", label: "Response time", value: "Within 2 hours (9am–9pm IST)", href: undefined },
          ].map((c, i) => (
            <a key={i} href={c.href || "#"} target={c.href?.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer" style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "12px 16px", marginBottom: "10px", textDecoration: "none",
                border: `1.5px dashed ${C.paperLines}`, background: "transparent",
                transition: "all 0.2s", borderRadius: "2px",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = C.stickyYellow; (e.currentTarget as HTMLAnchorElement).style.borderStyle = "solid"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.borderStyle = "dashed"; }}
            >
              <span style={{ fontSize: "20px" }}>{c.icon}</span>
              <div>
                <div style={{ fontFamily: HAND, fontSize: "11px", color: C.inkFaint, letterSpacing: "1px" }}>{c.label.toUpperCase()}</div>
                <div style={{ fontFamily: BODY, fontSize: "clamp(13px,2.5vw,15px)", color: C.ink }}>{c.value}</div>
              </div>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <WobblyBox color={C.blue} sw={2} fill={C.white} pad="clamp(20px,4vw,36px)">
            <h3 style={{ fontFamily: HAND, fontSize: "clamp(20px,4vw,26px)", fontWeight: 700, color: C.ink, marginBottom: "20px" }}>
              Book your free audit
            </h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
              <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "11px" }}>
                <input type="text" required placeholder="your name" value={form.name} onChange={set("name")}
                  style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue}
                  onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
                <input type="email" required placeholder="email" value={form.email} onChange={set("email")}
                  style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue}
                  onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              </div>
              <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "11px" }}>
                <input type="tel" placeholder="phone / WhatsApp" value={form.phone} onChange={set("phone")}
                  style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue}
                  onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
                <input type="text" placeholder="business name" value={form.business} onChange={set("business")}
                  style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = C.blue}
                  onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />
              </div>
              <textarea required placeholder="what do you want to automate? tell us the pain..." value={form.message}
                onChange={set("message")} rows={4}
                style={{ ...inputStyle, resize: "vertical", minHeight: "90px" }}
                onFocus={e => e.currentTarget.style.borderColor = C.blue}
                onBlur={e => e.currentTarget.style.borderColor = C.paperLines} />

              {status === "error" && (
                <div style={{ fontFamily: BODY, fontSize: "14px", color: C.red, padding: "8px 12px", background: `${C.red}10`, border: `1px solid ${C.red}30`, borderRadius: "2px" }}>
                  {errorMsg}
                </div>
              )}

              <WobblyBox color={C.blue} sw={2.2} fill={C.blue} pad="12px 24px" style={{ cursor: "pointer", textAlign: "center" }}>
                <button type="submit" disabled={status === "sending"} style={{
                  fontFamily: HAND, fontSize: "clamp(16px,3vw,20px)", fontWeight: 700, color: C.white,
                  background: "none", border: "none", cursor: status === "sending" ? "wait" : "pointer",
                  width: "100%", opacity: status === "sending" ? 0.7 : 1,
                }}>
                  {status === "sending" ? "sending..." : "send it over →"}
                </button>
              </WobblyBox>

              <p style={{ fontFamily: BODY, fontSize: "12px", color: C.inkFaint, textAlign: "center", margin: 0 }}>
                We reply within 2 hours · 9am – 9pm IST
              </p>
            </form>
          </WobblyBox>
        </Reveal>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// AI CHAT WIDGET — powered by Claude
// ─────────────────────────────────────────────────────────────

type Msg = { role: "user" | "assistant"; content: string };

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hey! 👋 I'm Val, Valenza's AI. Ask me anything about automation, or tell me what your business does and I'll show you where we can help." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pulse, setPulse] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: Msg = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setMessages(prev => [...prev, { role: "assistant", content: "" }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      if (!res.ok || !res.body) throw new Error("Chat unavailable");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: updated[updated.length - 1].content + chunk,
          };
          return updated;
        });
      }
    } catch {
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Having trouble connecting 😅 WhatsApp Ish directly: +91 74638 99559",
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  const onKey = (e: React.KeyboardEvent) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } };

  return (
    <>
      {/* Floating button */}
      <button onClick={() => setOpen(o => !o)} style={{
        position: "fixed", bottom: "88px", right: "20px", zIndex: 98,
        width: "56px", height: "56px", borderRadius: "50%",
        background: "linear-gradient(135deg, #4A7BF7, #9C6FE4)",
        border: `3px solid ${C.ink}`, boxShadow: "3px 3px 0 #2C2C2C",
        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.25s", animation: pulse ? "chat-pulse 2s ease-in-out 3" : "none",
      }}
        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1) rotate(-5deg)"}
        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.transform = "none"}
        title="Chat with Val, Valenza's AI"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C6.48 2 2 6.02 2 11c0 2.66 1.27 5.04 3.27 6.67L4 22l4.82-1.61A10.3 10.3 0 0012 21c5.52 0 10-4.02 10-9s-4.48-9-10-9zm1 13H7v-2h6v2zm2-4H7V9h8v2z" />
          </svg>
        )}
        {!open && pulse && (
          <div style={{
            position: "absolute", top: "-4px", right: "-4px", width: "14px", height: "14px",
            background: C.red, borderRadius: "50%", border: `2px solid ${C.white}`,
            animation: "ping 1.5s ease-in-out infinite",
          }} />
        )}
      </button>

      {/* Chat panel */}
      <div style={{
        position: "fixed", bottom: "158px", right: "20px", zIndex: 97,
        width: "clamp(300px, 90vw, 360px)",
        background: C.paper, border: `2px solid ${C.ink}`,
        boxShadow: "4px 4px 0 #2C2C2C",
        display: "flex", flexDirection: "column",
        transform: open ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        transformOrigin: "bottom right",
        maxHeight: "420px",
      }}>
        {/* Header */}
        <div style={{
          padding: "14px 18px", background: "linear-gradient(135deg, #4A7BF7, #9C6FE4)",
          display: "flex", alignItems: "center", gap: "10px",
          borderBottom: `2px solid ${C.ink}`,
        }}>
          <div style={{
            width: "34px", height: "34px", borderRadius: "50%",
            background: C.white, border: `2px solid ${C.ink}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: HAND, fontSize: "18px", fontWeight: 700, color: C.blue,
          }}>V</div>
          <div>
            <div style={{ fontFamily: HAND, fontSize: "17px", fontWeight: 700, color: C.white }}>Val — Valenza AI</div>
            <div style={{ fontFamily: BODY, fontSize: "12px", color: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: C.green, display: "inline-block" }} />
              Online · powered by Claude
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              {m.role === "assistant" ? (
                <div style={{
                  background: C.stickyYellow, padding: "10px 14px", maxWidth: "82%",
                  fontFamily: BODY, fontSize: "14px", color: C.ink, lineHeight: 1.55,
                  boxShadow: "1px 2px 4px rgba(0,0,0,0.08)",
                  position: "relative",
                }}>
                  <div style={{
                    position: "absolute", top: "-5px", left: "12px",
                    width: "36px", height: "12px", background: C.tape,
                    borderRadius: "2px", border: "1px solid rgba(200,180,100,0.3)",
                  }} />
                  {m.content || (
                    <span style={{ display: "flex", gap: "4px", alignItems: "center", padding: "2px 0" }}>
                      {[0, 0.2, 0.4].map((d, j) => (
                        <span key={j} style={{
                          width: "6px", height: "6px", borderRadius: "50%", background: C.inkFaint,
                          animation: `dot-bounce 1.2s ease-in-out ${d}s infinite`,
                          display: "inline-block",
                        }} />
                      ))}
                    </span>
                  )}
                </div>
              ) : (
                <div style={{
                  background: C.blue, padding: "10px 14px", maxWidth: "82%",
                  fontFamily: BODY, fontSize: "14px", color: C.white, lineHeight: 1.55,
                  borderRadius: "12px 12px 2px 12px",
                }}>{m.content}</div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: "10px 12px", borderTop: `2px dashed ${C.paperLines}`,
          display: "flex", gap: "8px", alignItems: "center",
          background: C.white,
        }}>
          <input ref={inputRef} type="text" value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={onKey} placeholder="Ask Val anything..."
            disabled={loading}
            style={{
              flex: 1, fontFamily: BODY, fontSize: "14px", padding: "8px 12px",
              border: `1.5px solid ${C.paperLines}`, background: C.paper, color: C.ink,
              outline: "none", borderRadius: "2px", transition: "border-color 0.2s",
            }}
            onFocus={e => e.currentTarget.style.borderColor = C.blue}
            onBlur={e => e.currentTarget.style.borderColor = C.paperLines}
          />
          <button onClick={send} disabled={loading || !input.trim()} style={{
            width: "36px", height: "36px", borderRadius: "50%",
            background: input.trim() ? C.blue : C.paperLines,
            border: "none", cursor: input.trim() ? "pointer" : "default",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s", flexShrink: 0,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// WHATSAPP FLOAT
// ─────────────────────────────────────────────────────────────

function WhatsAppFloat() {
  return (
    <a href={`https://wa.me/${WA}?text=Hi%20Valenza!%20I'd%20like%20to%20know%20about%20your%20automation%20services.`}
      target="_blank" rel="noopener noreferrer"
      style={{
        position: "fixed", bottom: "20px", right: "20px", zIndex: 99,
        width: "56px", height: "56px", background: C.whatsapp,
        border: `3px solid ${C.ink}`, boxShadow: "3px 3px 0 #2C2C2C",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", textDecoration: "none", transition: "all 0.25s", borderRadius: "50%",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.1) rotate(-5deg)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "none"; }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

// ─────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────

function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer style={{ padding: "48px 24px 24px", borderTop: `2px dashed ${C.paperLines}` }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "32px", marginBottom: "32px" }}>
          <div style={{ maxWidth: "280px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
              <DoodleCircle size={28} color={C.blue} sw={2} />
              <span style={{ fontFamily: HAND, fontSize: "20px", fontWeight: 700, color: C.ink, marginLeft: "-20px", position: "relative" }}>V</span>
              <span style={{ fontFamily: HAND, fontSize: "20px", fontWeight: 700, color: C.ink, marginLeft: "8px" }}>Valenza</span>
            </div>
            <p style={{ fontFamily: BODY, fontSize: "14px", color: C.inkFaint, lineHeight: 1.65 }}>
              Automation-first consultancy based in Pune. We build the systems that let your team focus on what actually matters.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer"
                style={{ width: "36px", height: "36px", background: C.whatsapp, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${C.ink}`, textDecoration: "none" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
              <a href={`mailto:${EMAIL}`}
                style={{ width: "36px", height: "36px", background: C.blue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${C.ink}`, textDecoration: "none" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
              </a>
            </div>
          </div>
          <div style={{ display: "flex", gap: "clamp(28px,5vw,56px)", flexWrap: "wrap" }}>
            {[
              { t: "Services", links: [["services", "n8n Automation"], ["services", "Zoho CRM"], ["services", "WhatsApp Bots"], ["services", "Lead Management"], ["services", "Dashboards"]] },
              { t: "Company", links: [["automation", "Our Work"], ["clients", "Clients"], ["pricing", "Pricing"], ["contact", "Contact"], ["contact", "Free Audit"]] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontFamily: HAND, fontSize: "17px", fontWeight: 700, color: C.blue, marginBottom: "12px" }}>{col.t}</h4>
                {col.links.map(([id, label], j) => (
                  <div key={j} onClick={() => go(id)} style={{ fontFamily: BODY, fontSize: "14px", color: C.inkLight, padding: "3px 0", cursor: "pointer" }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.color = C.blue}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.color = C.inkLight}
                  >{label}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{
          borderTop: `1.5px dashed ${C.paperLines}`, paddingTop: "16px",
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", alignItems: "center",
        }}>
          <span style={{ fontFamily: BODY, fontSize: "13px", color: C.inkFaint }}>© 2026 Valenza AI · Pune, India · Sketched with love ✏️</span>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy", "Terms", "NDA"].map((l, i) => (
              <span key={i} style={{ fontFamily: BODY, fontSize: "13px", color: C.inkFaint, cursor: "pointer" }}
                onMouseEnter={e => (e.currentTarget as HTMLSpanElement).style.color = C.blue}
                onMouseLeave={e => (e.currentTarget as HTMLSpanElement).style.color = C.inkFaint}
              >{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div style={{ background: C.paper, minHeight: "100vh", overflowX: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Patrick+Hand&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${C.yellowDark}; color: ${C.ink}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${C.paper}; }
        ::-webkit-scrollbar-thumb { background: ${C.paperLines}; border-radius: 4px; }
        input::placeholder, textarea::placeholder { color: ${C.inkFaint}; font-family: ${BODY}; }

        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes ping { 0%{transform:scale(1);opacity:1} 75%,100%{transform:scale(1.8);opacity:0} }
        @keyframes chat-pulse { 0%,100%{box-shadow:3px 3px 0 #2C2C2C} 50%{box-shadow:3px 3px 0 ${C.purple},0 0 20px ${C.purple}50} }
        @keyframes dot-bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }

        .nav-desktop { display: flex !important; }
        .nav-hamburger { display: none !important; }

        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .hero-sticky { display: none !important; }
          .hero-margin-line { display: none !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .hero-stats { flex-wrap: wrap !important; }
          .footer-grid { flex-direction: column !important; }
          .pricing-grid { grid-template-columns: 1fr !important; }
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
      <Pricing />
      <FAQ />
      <Contact />
      <WhatsAppFloat />
      <ChatWidget />
      <Footer />
    </div>
  );
}
