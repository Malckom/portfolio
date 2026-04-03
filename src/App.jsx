import { useState, useEffect, useRef } from "react";

const PROJECTS = [
  {
    id: 1,
    name: "Safi — Tours AI Agent",
    slug: "Tours_Agent",
    url: "https://github.com/Malckom/Tours_Agent",
    live: null,
    tech: ["Python", "Anthropic API", "AI Agent", "Claude"],
    category: "AI / Backend",
    color: "#A8FF3E",
    desc: "An AI-powered safari consultant (Safi) for Kenya Group Joining Safaris. Built with the Anthropic Claude API — handles package search, live pricing, lead creation, and human escalation via a tool-use agent architecture.",
    highlight: true,
  },
  {
    id: 2,
    name: "Perfect Find",
    slug: "PERFECT-FIND",
    url: "https://github.com/Malckom/PERFECT-FIND",
    live: "https://perfect-find-ebon.vercel.app",
    tech: ["Node.js", "JavaScript", "TypeScript", "HTML/CSS"],
    category: "Full-Stack",
    color: "#FF6B35",
    desc: "A curated gift brand e-commerce platform. Features a custom backend server, admin panel, and polished frontend for self-care and celebration gift boxes. Live on Vercel.",
    highlight: false,
  },
  {
    id: 3,
    name: "Jetwide Web",
    slug: "jetwide-web",
    url: "https://github.com/Malckom/jetwide-web",
    live: null,
    tech: ["PHP", "JavaScript", "WordPress", "Node.js", "CSS"],
    category: "Full-Stack",
    color: "#00D4FF",
    desc: "Full-featured travel and visa services web platform. Includes multi-form PHP backends for visa applications (UK, Dubai), car hire enquiries, job applications, WhatsApp integration, and a sitemap/SEO layer.",
    highlight: false,
  },
  {
    id: 4,
    name: "Flavour Fusion",
    slug: "flavour_fusion",
    url: "https://github.com/Malckom/flavour_fusion",
    live: null,
    tech: ["Node.js", "EJS", "Express"],
    category: "Web App",
    color: "#FF6B35",
    desc: "A recipe and food discovery platform built with server-side rendering. Features dynamic EJS templating and structured content delivery via Express.",
    highlight: false,
  },
  {
    id: 5,
    name: "Notes App",
    slug: "Notes",
    url: "https://github.com/Malckom/Notes",
    live: null,
    tech: ["Node.js", "JavaScript", "REST API"],
    category: "Backend",
    color: "#00D4FF",
    desc: "A full-featured note management API built with Node.js. Clean RESTful architecture with persistent storage.",
    highlight: false,
  },
  {
    id: 6,
    name: "ALX Higher Level Programming",
    slug: "alx-higher_level_programming",
    url: "https://github.com/Malckom/alx-higher_level_programming",
    live: null,
    tech: ["Python", "OOP", "Algorithms"],
    category: "Systems",
    color: "#A8FF3E",
    desc: "Comprehensive Python programming exercises covering OOP, data structures, algorithms, and systems-level concepts from the ALX Software Engineering programme.",
    highlight: false,
  },
];

const SKILLS = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Bash", "PHP"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Claude API"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "Nginx", "Vercel"] },
];

function TypewriterText({ text, speed = 45 }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) { clearInterval(t); setDone(true); }
    }, speed);
    return () => clearInterval(t);
  }, [text, speed]);
  return (
    <span>
      {displayed}
      {!done && <span style={{ borderRight: "2px solid #00D4FF", animation: "blink 1s step-end infinite" }}>&nbsp;</span>}
    </span>
  );
}

function Counter({ end, duration = 1800 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const observed = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !observed.current) {
        observed.current = true;
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          setVal(Math.round(p * end));
          if (p < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{val}</span>;
}

export default function Portfolio() {
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const c = dark ? {
    bg: "#080B0F", surface: "#0D1117", border: "#1C2333", borderHover: "#2C3A55",
    text: "#E8EAF0", muted: "#8890A0", accent: "#00D4FF", navBg: "#080B0Fee",
    sectionBg: "#0A0E14", inputBg: "#080B0F",
  } : {
    bg: "#F5F7FA", surface: "#FFFFFF", border: "#DDE2EC", borderHover: "#BCC4D8",
    text: "#0D1117", muted: "#5A6478", accent: "#0099CC", navBg: "#F5F7FAee",
    sectionBg: "#ECEEF4", inputBg: "#F5F7FA",
  };

  const navLink = (label, onClick, isAnchor = false, href = null) => {
    const style = { color: c.muted, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, cursor: "pointer", transition: "color 0.2s", textDecoration: "none", background: "none", border: "none", fontFamily: "'Syne', sans-serif", padding: 0 };
    if (isAnchor) return (
      <a key={label} href={href} target="_blank" rel="noreferrer" style={style}
        onMouseEnter={e => e.currentTarget.style.color = c.accent}
        onMouseLeave={e => e.currentTarget.style.color = c.muted}
      >{label} ↗</a>
    );
    return (
      <span key={label} style={style} onClick={onClick}
        onMouseEnter={e => e.currentTarget.style.color = c.accent}
        onMouseLeave={e => e.currentTarget.style.color = c.muted}
      >{label}</span>
    );
  };

  const btnPrimary = (label, href = null, onClick = null, download = false) => {
    const s = { background: c.accent, color: "#080B0F", border: "none", padding: "13px 28px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", borderRadius: 2, textDecoration: "none", display: "inline-block", transition: "opacity 0.2s" };
    if (href) return <a href={href} target={download ? "_self" : "_blank"} rel="noreferrer" download={download} style={s} onMouseEnter={e => e.currentTarget.style.opacity = "0.82"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>{label}</a>;
    return <button onClick={onClick} style={s} onMouseEnter={e => e.currentTarget.style.opacity = "0.82"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>{label}</button>;
  };

  const btnGhost = (label, href = null, onClick = null, download = false) => {
    const s = { background: "transparent", color: c.text, border: `1px solid ${c.border}`, padding: "12px 24px", fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", borderRadius: 2, textDecoration: "none", display: "inline-block", transition: "border-color 0.2s, color 0.2s" };
    if (href) return <a href={href} target={download ? "_self" : "_blank"} rel="noreferrer" download={download} style={s} onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.accent; }} onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.text; }}>{label}</a>;
    return <span style={s} onClick={onClick} onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.accent; }} onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.text; }}>{label}</span>;
  };

  return (
    <div style={{ background: c.bg, color: c.text, fontFamily: "'Syne', sans-serif", minHeight: "100vh", overflowX: "hidden", transition: "background 0.3s, color 0.3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #2C3A55; border-radius: 2px; }
        input, textarea { color-scheme: dark; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "18px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", background: scrolled ? c.navBg : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: scrolled ? `1px solid ${c.border}` : "1px solid transparent", transition: "all 0.3s" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: c.accent, letterSpacing: "0.1em" }}>MN://</div>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {navLink("about", () => scrollTo("about"))}
          {navLink("skills", () => scrollTo("skills"))}
          {navLink("contact", () => scrollTo("contact"))}
          {navLink("projects", null, true, "https://github.com/Malckom?tab=repositories")}
          <button onClick={() => setDark(!dark)} style={{ background: "none", border: `1px solid ${c.border}`, borderRadius: 2, padding: "5px 12px", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.muted, letterSpacing: "0.05em", transition: "all 0.2s" }}>
            {dark ? "☀ light" : "☾ dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 40px 80px", position: "relative", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 420, height: "100%", opacity: dark ? 0.035 : 0.055, backgroundImage: `linear-gradient(${c.accent} 1px, transparent 1px), linear-gradient(90deg, ${c.accent} 1px, transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none" }} />
        <div style={{ animation: "fadeUp 0.6s ease both" }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>Backend Engineer · Nairobi, Kenya</p>
          <h1 style={{ fontSize: "clamp(48px, 8vw, 86px)", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.03em", marginBottom: 28 }}>
            Malcom<br /><span style={{ color: c.accent }}>Nyaranga</span>
          </h1>
          <p style={{ fontSize: 15, color: c.muted, maxWidth: 520, lineHeight: 1.85, marginBottom: 40, fontFamily: "'JetBrains Mono', monospace" }}>
            <TypewriterText text="Building the backbone of the internet — one optimized line at a time." speed={38} />
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {btnPrimary("GitHub ↗", "https://github.com/Malckom")}
            {btnGhost("↓ Resume", "/resume.pdf", null, true)}
            {btnGhost("See Projects", null, () => scrollTo("projects"))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 160px))", gap: 32, marginTop: 80, paddingTop: 48, borderTop: `1px solid ${c.border}` }}>
          {[{ n: 37, label: "Repos" }, { n: 6, label: "Projects" }, { n: 22, label: "Followers" }].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em" }}><Counter end={s.n} /></div>
              <div style={{ fontSize: 11, color: c.muted, marginTop: 4, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>About</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 24 }}>I engineer systems that scale.</h2>
            <p style={{ color: c.muted, lineHeight: 1.8, marginBottom: 16, fontSize: 15 }}>Backend-focused software engineer passionate about high-performance, scalable systems. Building real-world projects — from AI agents to multi-service platforms — that push the limits of architecture and efficiency.</p>
            <p style={{ color: c.muted, lineHeight: 1.8, fontSize: 15 }}>Based in Nairobi — driven by clean code, robust APIs, and the craft of backend engineering.</p>
          </div>
          <div>
            {[
              { label: "Focus", val: "Backend Systems & APIs" },
              { label: "Training", val: "ALX Software Engineering" },
              { label: "Location", val: "Nairobi, Kenya" },
              { label: "Open to", val: "Remote & On-site Roles" },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: `1px solid ${c.border}` }}>
                <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: c.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>{r.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: c.text }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 40px", background: c.sectionBg, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Projects</p>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em" }}>What I've built</h2>
            </div>
            <a href="https://github.com/Malckom?tab=repositories" target="_blank" rel="noreferrer"
              style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: c.muted, textDecoration: "none", letterSpacing: "0.08em", borderBottom: `1px solid ${c.border}`, paddingBottom: 2, transition: "color 0.2s, border-color 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.color = c.accent; e.currentTarget.style.borderBottomColor = c.accent; }}
              onMouseLeave={e => { e.currentTarget.style.color = c.muted; e.currentTarget.style.borderBottomColor = c.border; }}
            >All 37 repos ↗</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PROJECTS.map((p, i) => (
              <div key={p.id}
                onClick={() => setActive(active === p.id ? null : p.id)}
                style={{ background: c.surface, border: `1px solid ${active === p.id ? c.accent + "60" : c.border}`, borderRadius: 2, padding: "24px 28px", cursor: "pointer", transition: "border-color 0.2s, transform 0.15s", animation: `fadeUp 0.5s ease ${i * 0.06}s both` }}
                onMouseEnter={e => { if (active !== p.id) e.currentTarget.style.borderColor = c.borderHover; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { if (active !== p.id) e.currentTarget.style.borderColor = active === p.id ? c.accent + "60" : c.border; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
                      <span style={{ width: 7, height: 7, borderRadius: "50%", background: p.color, display: "inline-block", flexShrink: 0 }} />
                      <h3 style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", color: c.text }}>{p.name}</h3>
                      {p.highlight && <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "#080B0F", background: c.accent, padding: "2px 8px", borderRadius: 2, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>Featured</span>}
                      <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: p.color, letterSpacing: "0.12em", textTransform: "uppercase" }}>{p.category}</span>
                    </div>
                    {active === p.id && (
                      <p style={{ color: c.muted, lineHeight: 1.75, fontSize: 14, marginBottom: 16, maxWidth: 620, animation: "fadeUp 0.25s ease" }}>{p.desc}</p>
                    )}
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.tech.map(t => (
                        <span key={t} style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", padding: "3px 10px", borderRadius: 2, background: dark ? "#141B28" : "#E8EDF6", color: c.muted, border: `1px solid ${c.border}`, letterSpacing: "0.04em" }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                    {active === p.id && (
                      <div style={{ display: "flex", gap: 8, animation: "fadeUp 0.25s ease" }} onClick={e => e.stopPropagation()}>
                        <a href={p.url} target="_blank" rel="noreferrer"
                          style={{ background: c.accent, color: "#080B0F", fontSize: 11, padding: "7px 14px", fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 2, textDecoration: "none" }}
                        >Repo ↗</a>
                        {p.live && (
                          <a href={p.live} target="_blank" rel="noreferrer"
                            style={{ background: "transparent", color: c.text, border: `1px solid ${c.border}`, fontSize: 11, padding: "6px 12px", fontFamily: "'Syne', sans-serif", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 2, textDecoration: "none" }}
                          >Live ↗</a>
                        )}
                      </div>
                    )}
                    <span style={{ color: c.borderHover, fontSize: 22, display: "inline-block", transform: active === p.id ? "rotate(45deg)" : "none", transition: "transform 0.2s", lineHeight: 1 }}>+</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Skills</p>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 48 }}>Tech stack</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
          {SKILLS.map(g => (
            <div key={g.group}>
              <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: c.accent, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>{g.group}</div>
              {g.items.map(item => (
                <div key={item} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: c.muted, padding: "7px 0", borderBottom: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: 10, transition: "color 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = c.text}
                  onMouseLeave={e => e.currentTarget.style.color = c.muted}
                >
                  <span style={{ color: c.accent, fontSize: 10 }}>▸</span>{item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 40px", background: c.sectionBg, borderTop: `1px solid ${c.border}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start" }}>
          <div>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Contact</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 20 }}>
              Let's build<br /><span style={{ color: c.accent }}>something great.</span>
            </h2>
            <p style={{ color: c.muted, lineHeight: 1.8, marginBottom: 40, fontSize: 15 }}>Open to backend engineering roles, collaborations, and interesting problems.</p>
            <div>
              {[
                { label: "LinkedIn", href: "https://linkedin.com/in/idkmal", val: "in/idkmal" },
                { label: "GitHub", href: "https://github.com/Malckom", val: "@Malckom" },
                { label: "Twitter / X", href: "https://x.com/_idk_mal", val: "@_idk_mal" },
                { label: "Instagram", href: "https://instagram.com/_.idk_mal", val: "@_.idk_mal" },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                  style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: `1px solid ${c.border}`, textDecoration: "none", transition: "border-color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderBottomColor = c.accent}
                  onMouseLeave={e => e.currentTarget.style.borderBottomColor = c.border}
                >
                  <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: c.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>{l.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: c.accent }}>{l.val} ↗</span>
                </a>
              ))}
            </div>
          </div>

          <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 2, padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "48px 0" }}>
                <div style={{ fontSize: 36, color: c.accent, marginBottom: 16, fontFamily: "'JetBrains Mono', monospace" }}>✓</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>Message sent!</h3>
                <p style={{ color: c.muted, fontSize: 14, lineHeight: 1.7 }}>Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.accent, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 24 }}>Send a message</p>
                {[
                  { key: "name", label: "Name", type: "text", ph: "Your name" },
                  { key: "email", label: "Email", type: "email", ph: "your@email.com" },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: c.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.ph} value={form[f.key]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      style={{ width: "100%", background: c.inputBg, border: `1px solid ${c.border}`, borderRadius: 2, padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: c.text, outline: "none", transition: "border-color 0.2s" }}
                      onFocus={e => e.target.style.borderColor = c.accent}
                      onBlur={e => e.target.style.borderColor = c.border}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: c.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Message</label>
                  <textarea placeholder="Tell me about your project or role..." value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    style={{ width: "100%", background: c.inputBg, border: `1px solid ${c.border}`, borderRadius: 2, padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: c.text, outline: "none", resize: "vertical", transition: "border-color 0.2s" }}
                    onFocus={e => e.target.style.borderColor = c.accent}
                    onBlur={e => e.target.style.borderColor = c.border}
                  />
                </div>
                <button onClick={() => { if (form.name && form.email && form.message) setSent(true); }}
                  style={{ width: "100%", background: c.accent, color: "#080B0F", border: "none", padding: "13px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", borderRadius: 2, transition: "opacity 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >Send Message →</button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${c.border}`, padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: c.muted }}>© 2026 Malcom Nyaranga</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: c.muted, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#A8FF3E", display: "inline-block", animation: "pulse 2s ease-in-out infinite" }} />
          Available for work
        </span>
      </footer>
    </div>
  );
}
