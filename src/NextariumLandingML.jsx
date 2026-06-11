import { useState, useEffect } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const c = {
  blue:        "#3B82F6",
  blueDark:    "#1D4ED8",
  blueDeep:    "#1E3A8A",
  blueLight:   "#EFF6FF",
  blueMid:     "#BFDBFE",
  green:       "#22C55E",
  greenDark:   "#15803D",
  greenLight:  "#F0FDF4",
  greenMid:    "#BBF7D0",
  text:        "#0F172A",
  textMuted:   "#475569",
  textLight:   "#94A3B8",
  border:      "#E2E8F0",
  borderMid:   "#CBD5E1",
  bg:          "#F8FAFC",
  bgAlt:       "#F1F5F9",
  white:       "#FFFFFF",
  gradient:    "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
  gradientSoft:"linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)",
};

// ─── Responsive Hook ─────────────────────────────────────────────────────────
function useWidth() {
  const [w, setW] = useState(1024);
  useEffect(() => {
    setW(window.innerWidth);
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const STATS = [
  { num: "500+",   label: "Verified experts",  icon: "👨‍💼" },
  { num: "3,200+", label: "Students guided",   icon: "🎓" },
  { num: "92%",    label: "Placement success", icon: "🚀" },
];

const FEATURES = [
  { icon: "🔍", title: "Verified experts",  desc: "Professionals screened by our team across 30+ industries." },
  { icon: "📅", title: "1-on-1 sessions",   desc: "Private mentoring that fits your college schedule." },
  { icon: "📝", title: "Resume review",     desc: "Actionable feedback from hiring managers and recruiters." },
  { icon: "🎙️", title: "Mock interviews",   desc: "Real-time practice with industry professionals." },
  { icon: "🗺️", title: "Career roadmap",    desc: "A personalised plan tailored to your goals and sector." },
  { icon: "⚡", title: "Skill building",    desc: "Curated challenges to sharpen your professional edge." },
];

const EXPERTS = [
  { initials: "AK", name: "Ananya Kapoor", role: "Senior Manager, Deloitte", tag: "Consulting", bg: "#EFF6FF", fg: "#1D4ED8" },
  { initials: "RS", name: "Rohan Sharma",  role: "Product Lead, Flipkart",   tag: "Product",    bg: "#F0FDF4", fg: "#15803D" },
  { initials: "PM", name: "Priya Mehta",   role: "Finance Analyst, HDFC",    tag: "Finance",    bg: "#EFF6FF", fg: "#1D4ED8" },
  { initials: "VN", name: "Vikram Nair",   role: "Brand Manager, HUL",       tag: "Marketing",  bg: "#F0FDF4", fg: "#15803D" },
];

const STEPS = [
  { num: "", title: "Create your profile",  desc: "Tell us your degree, goals, and target industries." },
  { num: "", title: "Browse & book",        desc: "Find verified experts by role and book a free session." },
  { num: "", title: "Grow & get placed",    desc: "Apply insights, track progress, and land your offer." },
];

const NAV_LINKS = ["How it works", "Experts", "For students"];

// ─── Shared Styles ────────────────────────────────────────────────────────────
const px = (n) => `${n}px`;
const btnBase = {
  border: "none", borderRadius: 10, cursor: "pointer",
  fontWeight: 500, transition: "opacity 0.15s, transform 0.1s",
  display: "inline-flex", alignItems: "center", gap: 6,
};

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const w = useWidth();
  const mobile = w < 640;
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${c.border}`,
    }}>
      <div style={{
        maxWidth: 1120, margin: "0 auto",
        padding: mobile ? "0.85rem 1.25rem" : "0.85rem 2rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        {/* Logo */}
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px", color: c.text }}>
          Mayank<span style={{ color: c.blue }}>ium</span>
        </div>

        {/* Desktop links */}
        {!mobile && (
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l} href="#" style={{ fontSize: 14, color: c.textMuted, textDecoration: "none", fontWeight: 500 }}>{l}</a>
            ))}
            <button style={{ ...btnBase, background: c.gradient, color: c.white, padding: "8px 20px", fontSize: 14, borderRadius: 8 }}>
              Join free
            </button>
          </div>
        )}

        {/* Mobile hamburger */}
        {mobile && (
          <button onClick={() => setOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: c.text }}>
            {open ? "✕" : "☰"}
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {mobile && open && (
        <div style={{ background: c.white, borderTop: `1px solid ${c.border}`, padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {NAV_LINKS.map(l => (
            <a key={l} href="#" style={{ fontSize: 15, color: c.text, textDecoration: "none", fontWeight: 500 }}>{l}</a>
          ))}
          <button style={{ ...btnBase, background: c.gradient, color: c.white, padding: "10px 20px", fontSize: 14, justifyContent: "center" }}>
            Join free
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const w = useWidth();
  const mobile = w < 640;

  return (
    <section style={{
      background: c.gradientSoft,
      padding: mobile ? "3.5rem 1.25rem 3rem" : "5rem 2rem 4rem",
      textAlign: "center",
      borderBottom: `1px solid ${c.border}`,
    }}>
      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        background: c.greenLight, color: c.greenDark,
        fontSize: 12, fontWeight: 600, padding: "5px 14px",
        borderRadius: 20, marginBottom: "1.5rem",
        border: `1px solid ${c.greenMid}`,
      }}>
        ✦ Zero-cost for students
      </div>

      <h1 style={{
        fontSize: mobile ? 32 : 52,
        fontWeight: 700,
        lineHeight: 1.15,
        maxWidth: 680,
        margin: "0 auto 1.25rem",
        color: c.text,
        letterSpacing: "-1px",
      }}>
        Connect with experts.{" "}
        <span style={{
          background: c.gradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Launch your career.
        </span>
      </h1>

      <p style={{
        fontSize: mobile ? 15 : 17,
        color: c.textMuted,
        maxWidth: 500,
        margin: "0 auto 2.5rem",
        lineHeight: 1.75,
      }}>
        mayank connects BBA &amp; MBA students with verified industry professionals
        for guidance that actually moves the needle on placement outcomes.
      </p>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button style={{
          ...btnBase,
          background: c.gradient,
          color: c.white,
          padding: mobile ? "12px 24px" : "13px 32px",
          fontSize: 15, borderRadius: 10,
          boxShadow: "0 4px 14px rgba(59,130,246,0.35)",
        }}>
          Get started — it's free ✦
        </button>
        <button style={{
          ...btnBase,
          background: c.white,
          color: c.text,
          border: `1.5px solid ${c.borderMid}`,
          padding: mobile ? "12px 24px" : "13px 32px",
          fontSize: 15,
        }}>
          Become an expert →
        </button>
      </div>

      {/* Social proof */}
      <p style={{ marginTop: "2rem", fontSize: 13, color: c.textLight }}>
        Trusted by students at IIM, XLRI, MDI &amp; 40+ top B-schools
      </p>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function Stats() {
  const w = useWidth();
  const mobile = w < 480;

  return (
    <div style={{
      maxWidth: 1120, margin: "0 auto",
      padding: mobile ? "2rem 1.25rem" : "2.5rem 2rem",
      display: "grid",
      gridTemplateColumns: mobile ? "1fr" : "repeat(3, 1fr)",
      gap: 16,
    }}>
      {STATS.map(({ num, label, icon }) => (
        <div key={label} style={{
          background: c.white,
          border: `1px solid ${c.border}`,
          borderRadius: 16,
          padding: "1.5rem 1.25rem",
          textAlign: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
          <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
          <div style={{
            fontSize: 34, fontWeight: 700, color: c.blue,
            letterSpacing: "-1px", lineHeight: 1,
          }}>{num}</div>
          <div style={{ fontSize: 13, color: c.textLight, marginTop: 6, fontWeight: 500 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ label, title, sub, center = false }) {
  const w = useWidth();
  const mobile = w < 640;
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: "2rem" }}>
      <span style={{
        display: "inline-block",
        fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: c.blue,
        background: c.blueLight, padding: "4px 12px",
        borderRadius: 20, marginBottom: "0.75rem",
      }}>{label}</span>
      <h2 style={{
        fontSize: mobile ? 24 : 32, fontWeight: 700,
        color: c.text, letterSpacing: "-0.5px",
        lineHeight: 1.2, marginBottom: sub ? "0.75rem" : 0,
        maxWidth: center ? 560 : "none",
        margin: center ? "0 auto" : undefined,
      }}>{title}</h2>
      {sub && (
        <p style={{
          fontSize: 15, color: c.textMuted,
          maxWidth: center ? 500 : 520,
          lineHeight: 1.7, marginTop: "0.75rem",
          margin: center ? "0.75rem auto 0" : "0.75rem 0 0",
        }}>{sub}</p>
      )}
    </div>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const w = useWidth();
  const mobile = w < 640;
  const cols = w < 480 ? 1 : w < 900 ? 2 : 3;

  return (
    <section style={{ background: c.bg, padding: mobile ? "3rem 1.25rem" : "4rem 2rem" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHeader
          label="Features"
          title="Everything you need to land your dream role"
          sub="From resume feedback to mock interviews — we cover every step of your placement journey."
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 16,
        }}>
          {FEATURES.map(({ icon, title, desc }) => (
            <div key={title} style={{
              background: c.white,
              border: `1px solid ${c.border}`,
              borderRadius: 16,
              padding: "1.5rem",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(59,130,246,0.12)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: c.blueLight,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, marginBottom: "1rem",
              }}>{icon}</div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: c.text, marginBottom: 6 }}>{title}</h3>
              <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experts ──────────────────────────────────────────────────────────────────
function Experts() {
  const w = useWidth();
  const mobile = w < 640;
  const cols = w < 480 ? 1 : w < 900 ? 2 : 4;

  return (
    <section style={{ background: c.white, padding: mobile ? "3rem 1.25rem" : "4rem 2rem" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHeader
          label="Meet our experts"
          title="Guidance from people who've been there"
          sub="Every expert on Nextarium is a working professional, hand-verified by our team."
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 16,
        }}>
          {EXPERTS.map(({ initials, name, role, tag, bg, fg }) => (
            <div key={name} style={{
              background: c.bg,
              border: `1px solid ${c.border}`,
              borderRadius: 16,
              padding: "1.5rem",
              display: "flex", flexDirection: "column", alignItems: "center",
              textAlign: "center",
              transition: "box-shadow 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.07)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{
                width: 60, height: 60, borderRadius: "50%",
                background: bg, color: fg,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 700,
                marginBottom: "0.9rem",
                border: `2px solid ${fg}22`,
              }}>{initials}</div>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: c.text, marginBottom: 2 }}>{name}</h3>
              <div style={{ fontSize: 12, color: c.textLight, marginBottom: 10 }}>{role}</div>
              <span style={{
                fontSize: 11, fontWeight: 600,
                background: c.blueLight, color: c.blueDark,
                padding: "3px 12px", borderRadius: 20,
              }}>{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const w = useWidth();
  const mobile = w < 640;
  const cols = w < 640 ? 1 : 3;

  return (
    <section style={{ background: c.bg, padding: mobile ? "3rem 1.25rem" : "4rem 2rem" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHeader
          label="How it works"
          title="Three steps to your next opportunity"
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 16,
        }}>
          {STEPS.map(({ num, title, desc }, i) => (
            <div key={num} style={{
              background: c.white,
              border: `1px solid ${c.border}`,
              borderRadius: 16,
              padding: "1.75rem 1.5rem",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Large faded number */}
              <div style={{
                position: "absolute", top: -8, right: 12,
                fontSize: 72, fontWeight: 900, color: c.blueLight,
                lineHeight: 1, userSelect: "none", pointerEvents: "none",
              }}>{num}</div>

              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: c.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, color: c.white,
                marginBottom: "1rem",
              }}>{i + 1}</div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: c.text, marginBottom: 8 }}>{title}</h3>
              <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  const w = useWidth();
  const mobile = w < 640;

  return (
    <section style={{
      background: c.gradient,
      padding: mobile ? "3.5rem 1.25rem" : "5rem 2rem",
      textAlign: "center",
    }}>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.6)",
          marginBottom: "1rem",
        }}>Get started today</div>
        <h2 style={{
          fontSize: mobile ? 26 : 38, fontWeight: 700,
          color: c.white, marginBottom: "1rem",
          letterSpacing: "-0.5px", lineHeight: 1.2,
        }}>
          Ready to accelerate your career?
        </h2>
        <p style={{
          fontSize: 16, color: "rgba(255,255,255,0.75)",
          lineHeight: 1.7, marginBottom: "2rem",
        }}>
          Join thousands of BBA &amp; MBA students already getting guidance from India's top professionals.
        </p>
        <button style={{
          ...btnBase,
          background: c.white,
          color: c.blueDark,
          padding: "14px 36px",
          fontSize: 15, borderRadius: 10,
          fontWeight: 700,
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          justifyContent: "center",
        }}>
          Join Mayank for free ✦
        </button>
        <p style={{ marginTop: "1rem", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
          No credit card required · Free forever for students
        </p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const w = useWidth();
  const mobile = w < 640;

  return (
    <footer style={{
      background: c.white,
      borderTop: `1px solid ${c.border}`,
      padding: mobile ? "1.5rem 1.25rem" : "1.5rem 2rem",
    }}>
      <div style={{
        maxWidth: 1120, margin: "0 auto",
        display: "flex",
        flexDirection: mobile ? "column" : "row",
        justifyContent: "space-between",
        alignItems: mobile ? "flex-start" : "center",
        gap: mobile ? "0.75rem" : 0,
      }}>
        <div>
          <span style={{ fontSize: 15, fontWeight: 700, color: c.text }}>
            Mayank
          </span>
          <span style={{ marginLeft: 12, fontSize: 12, color: c.textLight }}>© 2025</span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Privacy", "Terms", "Contact"].map(item => (
            <a key={item} href="#" style={{ fontSize: 13, color: c.textLight, textDecoration: "none" }}>{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function NextariumLanding() {
  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: c.text,
      background: c.bg,
      minHeight: "100vh",
    }}>
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <Experts />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
}
