import { useState, useEffect, useRef, createContext, useContext } from "react";
import { Users, Briefcase, MessageSquareText, Target, TrendingUp, Lightbulb, ClipboardCheck, GraduationCap, Building2, Award, X, Moon, Sun } from "lucide-react";
// ─── Design Tokens ────────────────────────────────────────────────────────────
const lightColors = {
  fontDisplay:  "'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif",
  fontBody:     "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  violet:       "#2563EB",
  violetDark:   "#1D4ED8",
  violetDeep:   "#1E3A8A",
  violetLight:  "#EFF6FF",
  violetMid:    "#BFDBFE",
  amber:        "#0EA5E9",
  amberDark:    "#0284C7",
  amberLight:   "#F0F9FF",
  rose:         "#06B6D4",
  roseDark:     "#0E7490",
  roseLight:    "#ECFEFF",
  teal:         "#14B8A6",
  tealDark:     "#0D9488",
  tealLight:    "#F0FDFA",
  tealMid:      "#5EEAD4",
  text:         "#0F172A",
  textMuted:    "#4B5563",
  textLight:    "#9CA3AF",
  border:       "#E5E7EB",
  borderMid:    "#D1D5DB",
  bg:           "#FAFAFA",
  white:        "#FFFFFF",
  cardBg:       "#FFFFFF",
  navBg:        "rgba(255,255,255,0.95)",
  gradHero:     "linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #06B6D4 100%)",
  gradPrimary:  "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
  gradAmber:    "linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)",
  gradTeal:     "linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)",
  gradRose:     "linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)",
};

const darkColors = {
  ...lightColors,
  violetLight:  "rgba(37,99,235,0.16)",
  violetMid:    "rgba(37,99,235,0.35)",
  amberLight:   "rgba(14,165,233,0.16)",
  roseLight:    "rgba(6,182,212,0.16)",
  tealLight:    "rgba(20,184,166,0.16)",
  tealMid:      "rgba(20,184,166,0.35)",
  text:         "#F1F5F9",
  textMuted:    "#94A3B8",
  textLight:    "#64748B",
  border:       "#1E293B",
  borderMid:    "#334155",
  bg:           "#0B1220",
  cardBg:       "#111827",
  navBg:        "rgba(11,18,32,0.9)",
};

const ThemeContext = createContext({ ...lightColors, dark: false, toggleDark: () => {} });
function useTheme() { return useContext(ThemeContext); }

function useWidth() {
  const [w, setW] = useState(390);
  useEffect(() => {
    setW(window.innerWidth);
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}


// ─── Scroll reveal wrapper ────────────────────────────────────────────────────
function Reveal({ children, delay = 0, y = 22, style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const IMPACT_STATS = [
  { num: "70+",  label: "Students empowered",                              Icon: GraduationCap },
  { num: "20+",  label: "Top brands & startup exposure",                   Icon: Building2 },
  { num: "10+",  label: "Mentors from top B-Schools and leading companies", Icon: Users },
  { num: "95%",  label: "Students feel more career-ready",                 Icon: Award },
];

const FEATURES = [
  { icon: "verified.png", title: "Verified experts",  desc: "Professionals screened by our team across 30+ industries.", color: "#2563EB", bg: "#EFF6FF" },
  { icon: "meeting.png", title: "1-on-1 sessions",   desc: "Private mentoring that fits your college schedule.",        color: "#14B8A6", bg: "#F0FDFA" },
  { icon: "cv.png", title: "Resume review",     desc: "Actionable feedback from hiring managers and recruiters.",  color: "#06B6D4", bg: "#ECFEFF" },
  { icon: "interview.png", title: "Mock interviews",   desc: "Real-time practice with industry professionals.",           color: "#0EA5E9", bg: "#F0F9FF" },
  { icon: "success.png", title: "Career roadmap",    desc: "A personalised plan tailored to your goals and sector.",   color: "#3B82F6", bg: "#EFF6FF" },
  { icon: "icons8-development-skill-50.png",  title: "Skill building",    desc: "Curated challenges to sharpen your professional edge.",    color: "#0891B2", bg: "#F0F9FF" },
];

const EXPERTS = [
  { initials: "AK", name: "Ananya Kapoor", role: "Senior Manager, Deloitte", tag: "Consulting", grad: lightColors.gradPrimary },
  { initials: "RS", name: "Rohan Sharma",  role: "Product Lead, Flipkart",   tag: "Product",    grad: lightColors.gradTeal    },
  { initials: "PM", name: "Priya Mehta",   role: "Finance Analyst, HDFC",    tag: "Finance",    grad: lightColors.gradRose    },
  { initials: "VN", name: "Vikram Nair",   role: "Brand Manager, HUL",       tag: "Marketing",  grad: lightColors.gradAmber   },
];

const STEPS = [
  { title: "Register through the Website",  desc: "Sign up using the registration link or QR code avaliable on the Website.", colorKey: "violet", bgKey: "violetLight" },
  { title: "Pick Up Your Career Track",        desc: "Choose the career track you want to specialize in and start your learning journey.", colorKey: "teal", bgKey: "tealLight" },
  { title: "Get Your Live Project Brief & Begin",    desc: "Attend the orientation, Receive your project brief, and begin working on a real industry challenge.", colorKey: "rose", bgKey: "roseLight" },
];

const NAV_LINKS = ["How it works", "Experts", "For students"];

const CYCLE_WEEKS = [
  {
    week: "Week 1", title: "1-on-1 CV Review Session", Icon: Users,
    bullets: [
      "Dedicated 1-on-1 CV review with an experienced mentor",
      "Recruiter-focused feedback to strengthen your professional profile",
    ],
  },
  {
    week: "Week 2-3", title: "Industry Live Project", Icon: Briefcase,
    bullets: [
      "Master industry concepts through an expert-led learning session",
      "Apply your learning by solving a real business case for a leading brand and submit a report",
    ],
  },
  {
    week: "Week 4", title: "Expert Review & Feedback", Icon: MessageSquareText,
    bullets: [
      "Detailed feedback on your strategy, research, and business thinking",
      "Performance scorecard, certification, and career guidance",
    ],
  },
];

const EVAL_ICONS = [
  { Icon: Target,          label: "Performance scorecard" },
  { Icon: TrendingUp,      label: "Career growth tracking" },
  { Icon: Lightbulb,       label: "Actionable insights" },
  { Icon: ClipboardCheck,  label: "Certification" },
];

// ─── Logo Mark ────────────────────────────────────────────────────────────────
function LogoMark({ size = 64 }) {
 return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="logoClip">
          <rect width="64" height="64" rx="12" />
        </clipPath>
      </defs>

      <image
        href="WhatsApp Image 2026-07-25 at 11.40.42 PM.jpeg"
        x="0"
        y="0"
        width="64"
        height="64"
        clipPath="url(#logoClip)"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}

const btnBase = {
  border: "none", borderRadius: 12, cursor: "pointer",
  fontWeight: 600, transition: "transform 0.2s cubic-bezier(0.16,1,0.3,1), box-shadow 0.2s, background 0.2s",
  display: "inline-flex", alignItems: "center", gap: 8,
  fontFamily: "inherit",
};

function hoverLift(scale = 1.035) {
  return {
    onMouseEnter: e => { e.currentTarget.style.transform = `translateY(-2px) scale(${scale})`; },
    onMouseLeave: e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; },
  };
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const w = useWidth();
  const mobile = w < 700;
  const [open, setOpen] = useState(false);
  const c = useTheme();

  const ThemeToggle = ({ style = {} }) => (
    <button
      onClick={c.toggleDark}
      aria-label="Toggle dark mode"
      style={{
        width: 38, height: 38, borderRadius: "50%", border: `1.5px solid ${c.border}`,
        background: c.cardBg, cursor: "pointer", display: "flex",
        alignItems: "center", justifyContent: "center", flexShrink: 0,
        color: c.text, transition: "transform 0.2s cubic-bezier(0.16,1,0.3,1)",
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.08)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      {c.dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: c.navBg,
      backdropFilter: "blur(16px)",
      borderBottom: `1px solid ${c.border}`,
    }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        padding: mobile ? "0.85rem 1.25rem" : "1rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: mobile ? 8 : 10 }}>
          <LogoMark size={mobile ? 42 : 52} />
          <div style={{ fontSize: mobile ? 20 : 24, fontWeight: 800, letterSpacing: "-0.5px", fontFamily: c.fontDisplay }}>
            <span style={{ background: c.gradPrimary, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>NEXTAR</span>
            <span style={{ color: c.text }}>IUM</span>
          </div>
        </div>

        {!mobile && (
          <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l} href="#" style={{ fontSize: 15, color: c.textMuted, textDecoration: "none", fontWeight: 500 }}>{l}</a>
            ))}
            <ThemeToggle />
            <button {...hoverLift(1.04)} style={{ ...btnBase, background: c.gradPrimary, color: c.white, padding: "10px 24px", fontSize: 15, boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}>
              Join Now ✦
            </button>
          </div>
        )}

        {mobile && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ThemeToggle />
            <button onClick={() => setOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: c.text, padding: 4 }}>
              {open ? "✕" : "☰"}
            </button>
          </div>
        )}
      </div>

      {mobile && open && (
        <div style={{
          background: c.cardBg, borderTop: `1px solid ${c.border}`, padding: "1rem 1.25rem",
          display: "flex", flexDirection: "column", gap: "1rem",
          animation: "menuSlide 0.25s cubic-bezier(0.16,1,0.3,1)",
        }}>
          {NAV_LINKS.map((l, i) => (
            <a key={l} href="#" style={{
              fontSize: 16, color: c.text, textDecoration: "none", fontWeight: 500, padding: "0.25rem 0",
              animation: `menuSlide 0.3s cubic-bezier(0.16,1,0.3,1) ${i * 50}ms both`,
            }}>{l}</a>
          ))}
          <button style={{
            ...btnBase, background: c.gradPrimary, color: c.white, padding: "13px 24px", fontSize: 15,
            justifyContent: "center", width: "100%",
            animation: `menuSlide 0.3s cubic-bezier(0.16,1,0.3,1) ${NAV_LINKS.length * 50}ms both`,
          }}>
            Join Now ✦
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;

  return (
    <section style={{
      background: c.gradHero,
      padding: mobile ? "3rem 1.25rem 4.5rem" : "7rem 3rem 8rem",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: -80, left: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(96,165,250,0.2)", filter: "blur(60px)", pointerEvents: "none", animation: "floatY 9s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: -60, right: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(6,182,212,0.22)", filter: "blur(60px)", pointerEvents: "none", animation: "floatY 11s ease-in-out infinite reverse" }} />

      <div style={{ position: "relative", maxWidth: 900, margin: "0 auto" }}>
        {/* Badge */}
        <Reveal delay={0} y={14}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
            color: c.white, fontSize: mobile ? 11 : 13, fontWeight: 600,
            padding: mobile ? "5px 14px" : "6px 18px",
            borderRadius: 24, marginBottom: mobile ? "1.25rem" : "2rem",
            border: "1px solid rgba(255,255,255,0.25)",
            maxWidth: "100%", textAlign: "center",
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: "50%", background: "#FFFFFF", flexShrink: 0,
              animation: "softPulse 2s ease-in-out infinite",
            }} />
            {mobile ? "Especially for students · 40+ B-schools" : "Zero-cost for students · Trusted by 40+ B-schools"}
          </div>
        </Reveal>

        <Reveal delay={100} y={18}>
          <h1 style={{
            fontSize: mobile ? 34 : 68,
            fontWeight: 800, lineHeight: 1.1,
            color: c.white, letterSpacing: mobile ? "-1px" : "-2px",
            marginBottom: mobile ? "1rem" : "1.5rem",
          }}>
            Connect with experts.{" "}
            <span style={{ background: "linear-gradient(90deg, #7DD3FC, #38BDF8, #22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Launch your career.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200} y={18}>
          <p style={{
            fontSize: mobile ? 15 : 20, color: "rgba(255,255,255,0.8)",
            maxWidth: 620, margin: mobile ? "0 auto 1.75rem" : "0 auto 2.5rem",
            lineHeight: 1.75,
          }}>
            NEXTARIUM connects MBA students with verified industry professionals
            for guidance that actually moves the needle on placement outcomes.
          </p>
        </Reveal>

        <Reveal delay={300} y={18}>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexDirection: mobile ? "column" : "row", alignItems: "center" }}>
            <button {...hoverLift(1.045)} style={{
              ...btnBase, background: c.white, color: c.violetDark,
              padding: mobile ? "14px 28px" : "16px 36px", fontSize: mobile ? 15 : 16,
              boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
              width: mobile ? "100%" : "auto", justifyContent: "center",
            }}>
              Get started — it's Here ✦
            </button>
            <button {...hoverLift(1.03)} style={{
              ...btnBase, background: "rgba(255,255,255,0.12)", color: c.white,
              border: "1.5px solid rgba(255,255,255,0.35)",
              padding: mobile ? "14px 28px" : "16px 36px", fontSize: mobile ? 15 : 16,
              width: mobile ? "100%" : "auto", justifyContent: "center",
            }}>
              Become an expert →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Impact Stats ─────────────────────────────────────────────────────────────
function Stats() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 600;
  const cols = w < 560 ? 1 : 2;

  return (
    <div style={{
      maxWidth: 900, margin: mobile ? "0 auto" : "-2.2rem auto 0",
      padding: mobile ? "1.5rem 1.25rem 0" : "0 3rem",
      position: "relative", zIndex: 10,
    }}>
      <Reveal delay={0} y={12}>
        <div style={{ textAlign: "center", position: "relative", zIndex: 2, marginBottom: 12 }}>
          <span style={{
            display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em",
            color: c.white, background: c.violetDeep,
            padding: "8px 22px", borderRadius: 24,
            boxShadow: "0 6px 18px rgba(30,58,138,0.35)",
          }}>Impact that matters</span>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div style={{
          background: c.cardBg, borderRadius: 24,
          border: `1px solid ${c.border}`,
          boxShadow: mobile ? "0 4px 16px rgba(0,0,0,0.07)" : "0 10px 40px rgba(0,0,0,0.1)",
          padding: mobile ? "2rem 1.25rem 1.25rem" : "2.75rem 2.5rem 2rem",
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}>
          {IMPACT_STATS.map(({ num, label, Icon }, i) => {
            const isRightCol = cols === 2 && i % 2 === 0;
            const isTopRow = cols === 2 ? i < 2 : i < IMPACT_STATS.length - 1;
            return (
              <div key={label} style={{
                display: "flex", alignItems: "center", gap: mobile ? 12 : 16,
                padding: mobile ? "1rem 0.5rem" : "1.25rem 1.5rem",
                borderRight: isRightCol ? `1px solid ${c.border}` : "none",
                borderBottom: isTopRow ? `1px solid ${c.border}` : "none",
              }}>
                <div style={{
                  width: mobile ? 42 : 52, height: mobile ? 42 : 52, borderRadius: 14, flexShrink: 0,
                  background: c.violetLight, display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={mobile ? 20 : 24} color={c.violet} strokeWidth={2} />
                </div>
                <div>
                  <div style={{
                    fontSize: mobile ? 24 : 32, fontWeight: 800, color: c.violet,
                    letterSpacing: "-1px", lineHeight: 1.1, fontFamily: c.fontDisplay,
                  }}>{num}</div>
                  <div style={{ fontSize: mobile ? 12 : 13, color: c.textMuted, marginTop: 2, lineHeight: 1.4, maxWidth: 220 }}>{label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ label, title, sub, center = false, accentColor = null, darkBg = false }) {
  const w = useWidth();
  const c = useTheme();
  const resolvedAccent = accentColor || c.violet;
  const mobile = w < 700;
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: mobile ? "1.75rem" : "2.5rem" }}>
      <span style={{
        display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
        textTransform: "uppercase", color: resolvedAccent,
        background: `${resolvedAccent}20`, padding: "5px 14px",
        borderRadius: 24, marginBottom: "0.85rem",
        border: `1px solid ${resolvedAccent}35`,
      }}>{label}</span>
      <h2 style={{
        fontSize: mobile ? 24 : 38, fontWeight: 800,
        color: darkBg ? "#fff" : c.text, letterSpacing: mobile ? "-0.5px" : "-1px",
        lineHeight: 1.2, maxWidth: center ? 600 : "none",
        margin: center ? "0 auto" : undefined,
      }}>{title}</h2>
      {sub && (
        <p style={{
          fontSize: mobile ? 14 : 17, color: darkBg ? "rgba(255,255,255,0.62)" : c.textMuted,
          maxWidth: center ? 540 : 560, lineHeight: 1.7, marginTop: "0.65rem",
          margin: center ? "0.65rem auto 0" : "0.65rem 0 0",
        }}>{sub}</p>
      )}
    </div>
  );
}

const LEARNING_STEPS = [
  { n: 1, title: "Career Track Enrolment",   desc: "Choose your path and unlock your journey" },
  { n: 2, title: "Industry Learning Module", desc: "Learn industry-relevant skills through expert-curated content" },
  { n: 3, title: "Live Project",             desc: "Apply your learning to solve real-world business problems" },
  { n: 4, title: "Assignment Submission",    desc: "Submit assignments and showcase your understanding" },
  { n: 5, title: "Expert Review",            desc: "Get evaluated by industry professionals" },
  { n: 6, title: "Feedback Session",         desc: "Receive personalized feedback to improve and grow" },
  { n: 7, title: "Certification",            desc: "Earn industry-recognized certification" },
  { n: 8, title: "Internship Opportunity",   desc: "Get matched with top companies for internship roles" },
  { n: 9, title: "Referral Opportunity",     desc: "Receive referrals and fast-track your career opportunities" },
];

// ─── Learning Framework ───────────────────────────────────────────────────────
function LearningFramework() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;
  const cols = w < 560 ? 1 : w < 980 ? 2 : 3;

  return (
    <section style={{ background: c.bg, padding: mobile ? "3rem 1.25rem" : "6rem 3rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader center label="Learning framework" title="Nine steps from enrolment to opportunity"
          sub="A structured path that takes you from choosing your track to landing referrals — with expert review at every stage." />
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: mobile ? 12 : 20 }}>
          {LEARNING_STEPS.map(({ n, title, desc }, i) => (
            <Reveal key={n} delay={i * 60}>
              <div
                {...hoverLift(1.02)}
                style={{
                  background: c.cardBg, border: `1.5px solid ${c.violet}30`,
                  borderRadius: 16, padding: mobile ? "1.25rem" : "1.5rem 1.5rem 1.5rem 1.25rem",
                  display: "flex", gap: 14, alignItems: "flex-start",
                  position: "relative", overflow: "hidden",
                  transition: "transform 0.2s cubic-bezier(0.16,1,0.3,1), box-shadow 0.2s",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.02)"; e.currentTarget.style.boxShadow = `0 12px 28px ${c.violet}18`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.02)"; }}
              >
                <div style={{
                  width: mobile ? 34 : 38, height: mobile ? 34 : 38, borderRadius: 8, flexShrink: 0,
                  background: c.gradPrimary, color: c.white,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: mobile ? 15 : 17, fontWeight: 800,
                  boxShadow: `0 4px 12px ${c.violet}44`,
                }}>{n}</div>
                <div>
                  <h3 style={{ fontSize: mobile ? 15 : 17, fontWeight: 700, color: c.text, margin: "0 0 4px" }}>{title}</h3>
                  <p style={{ fontSize: mobile ? 13 : 14, color: c.textMuted, lineHeight: 1.6, margin: 0 }}>{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;
  const cols = w < 500 ? 1 : w < 1000 ? 2 : 3;

  return (
    <section style={{ background: c.bg, padding: mobile ? "3rem 1.25rem" : "6rem 3rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader center label="Features" title="Everything you need to land your dream role"
          sub="From resume feedback to mock interviews — we cover every step of your placement journey." />
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: mobile ? 12 : 20 }}>
          {FEATURES.map(({ icon, title, desc, color, bg }) => (
            <div key={title} style={{
              background: c.cardBg, border: `1.5px solid ${c.border}`,
              borderRadius: 20, padding: mobile ? "1.25rem" : "1.75rem",
              transition: "box-shadow 0.25s, transform 0.25s, border-color 0.25s",
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 12px 40px ${color}22`; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = `${color}44`; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = c.border; }}
            >
              <div style={{
                width: mobile ? 44 : 52,
                 height: mobile ? 44 : 52,
                  borderRadius: 14,
                background: bg,
                 border: `1.5px solid ${color}22`,
                display: "flex",
                 alignItems: "center", 
                 justifyContent: "center",
                fontSize: mobile ? 22 : 26,
                 marginBottom: "0.85rem",
              }}><img
  src={icon}
  alt={title}
  style={{
    width: "28px",
    height: "28px",
    objectFit: "contain"
  }}
/></div>
              <h3 style={{ fontSize: mobile ? 15 : 17, fontWeight: 700, color: c.text, marginBottom: 6 }}>{title}</h3>
              <p style={{ fontSize: mobile ? 13 : 14, color: c.textMuted, lineHeight: 1.65, margin: 0 }}>{desc}</p>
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
  const c = useTheme();
  const mobile = w < 700;
  const cols = w < 500 ? 2 : w < 900 ? 2 : 4;

  return (
    <section style={{ background: "linear-gradient(180deg, #0B1220 0%, #164E63 100%)", padding: mobile ? "3rem 1.25rem" : "6rem 3rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader center darkBg label="Meet our experts" title="Guidance from people who've been there"
          sub="Every expert on NEXTARIUM is a working professional, hand-verified by our team." accentColor="#67E8F9" />
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: mobile ? 12 : 20 }}>
          {EXPERTS.map(({ initials, name, role, tag, grad }) => (
            <div key={name} style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 20, padding: mobile ? "1.25rem 1rem" : "2rem 1.5rem",
              display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
            }}>
              <div style={{
                width: mobile ? 52 : 68, height: mobile ? 52 : 68, borderRadius: "50%",
                background: grad, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: mobile ? 16 : 22, fontWeight: 800, color: c.white,
                marginBottom: "0.75rem", boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}>{initials}</div>
              <h3 style={{ fontSize: mobile ? 13 : 16, fontWeight: 700, color: c.white, marginBottom: 3 }}>{name}</h3>
              <div style={{ fontSize: mobile ? 11 : 13, color: "rgba(255,255,255,0.48)", marginBottom: 10, lineHeight: 1.4 }}>{role}</div>
              <span style={{
                fontSize: mobile ? 10 : 12, fontWeight: 700,
                background: "rgba(255,255,255,0.1)", color: "#67E8F9",
                padding: mobile ? "3px 10px" : "4px 14px", borderRadius: 24,
                border: "1px solid rgba(6,182,212,0.35)",
              }}>{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Project Cycle ────────────────────────────────────────────────────────────
function ProjectCycle() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;
  const cols = mobile ? 1 : 3;

  return (
    <section style={{ background: c.cardBg, padding: mobile ? "3rem 1.25rem" : "6rem 3rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader center label="Project cycle" title="Every project follows the same disciplined cadence"
          sub="From orientation to a certified, expert-reviewed outcome — regardless of specialization." />

        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: mobile ? 12 : 20, marginBottom: mobile ? "3rem" : "5rem" }}>
          {CYCLE_WEEKS.map(({ week, title, Icon, bullets }, i) => (
            <Reveal key={week} delay={i * 90}>
              <div
                style={{
                  background: c.bg, border: `1.5px solid ${c.border}`,
                  borderRadius: 20, padding: mobile ? "1.5rem 1.25rem" : "2rem",
                  transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s, border-color 0.25s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 14px 32px ${c.violet}18`; e.currentTarget.style.borderColor = `${c.violet}44`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = c.border; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
                    background: c.gradPrimary, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={22} color={c.white} strokeWidth={2} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: c.violet }}>{week}</div>
                    <h3 style={{ fontSize: mobile ? 16 : 18, fontWeight: 700, color: c.text, margin: "2px 0 0" }}>{title}</h3>
                  </div>
                </div>
                <div style={{ width: 40, height: 3, borderRadius: 2, background: c.gradPrimary, marginBottom: 14 }} />
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  {bullets.map(b => (
                    <li key={b} style={{ display: "flex", gap: 10, fontSize: mobile ? 13 : 14, color: c.textMuted, lineHeight: 1.6 }}>
                      <span style={{ color: c.rose, flexShrink: 0 }}>●</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <SectionHeader label="Evaluation & recognition" title="How your work gets scored" accentColor={c.rose} />

        <div style={{ display: "grid", gridTemplateColumns: mobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: mobile ? 10 : 16 }}>
          {EVAL_ICONS.map(({ Icon, label }, i) => (
            <Reveal key={label} delay={i * 80} y={14}>
              <div style={{
                background: c.violetLight, border: `1.5px solid ${c.violet}22`,
                borderRadius: 16, padding: mobile ? "1rem 0.85rem" : "1.5rem 1rem",
                textAlign: "center", transition: "transform 0.2s cubic-bezier(0.16,1,0.3,1)",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{
                  width: 42, height: 42, borderRadius: 12, margin: "0 auto 10px",
                  background: c.cardBg, display: "flex", alignItems: "center", justifyContent: "center",
                  border: `1.5px solid ${c.violet}30`,
                }}>
                  <Icon size={20} color={c.violet} strokeWidth={2} />
                </div>
                <div style={{ fontSize: mobile ? 12 : 13, fontWeight: 600, color: c.text, lineHeight: 1.4 }}>{label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;
  const cols = mobile ? 1 : 3;

  return (
    <section style={{ background: c.cardBg, padding: mobile ? "3rem 1.25rem" : "6rem 3rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader center label="How it works" title="Three steps to your next opportunity" />
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: mobile ? 12 : 20 }}>
          {STEPS.map(({ title, desc, colorKey, bgKey }, i) => {
            const color = c[colorKey];
            const bg = c[bgKey];
            return (
            <Reveal key={title} delay={i * 100}>
              <div
                style={{
                  background: bg, border: `1.5px solid ${color}22`,
                  borderRadius: 24, padding: mobile ? "1.5rem 1.25rem" : "2.5rem 2rem",
                  position: "relative", overflow: "hidden",
                  transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 32px ${color}22`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `${color}10`, animation: "floatY 7s ease-in-out infinite" }} />
                <div style={{
                  width: mobile ? 36 : 44, height: mobile ? 36 : 44, borderRadius: "50%",
                  background: color, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: mobile ? 15 : 18, fontWeight: 800, color: c.white,
                  marginBottom: "1rem", boxShadow: `0 4px 14px ${color}44`,
                }}>{i + 1}</div>
                <h3 style={{ fontSize: mobile ? 16 : 19, fontWeight: 700, color: c.text, marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: mobile ? 13 : 15, color: c.textMuted, lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;

  return (
    <section style={{
      background: c.gradPrimary, padding: mobile ? "3.5rem 1.25rem" : "6rem 3rem",
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: -80, left: "20%", width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.06)", filter: "blur(40px)", pointerEvents: "none", animation: "floatY 10s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: -60, right: "15%", width: 240, height: 240, borderRadius: "50%", background: "rgba(6,182,212,0.22)", filter: "blur(50px)", pointerEvents: "none", animation: "floatY 8s ease-in-out infinite reverse" }} />

      <div style={{ maxWidth: 680, margin: "0 auto", position: "relative" }}>
        <Reveal delay={0} y={14}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.9)",
            fontSize: 12, fontWeight: 600, padding: "5px 16px",
            borderRadius: 24, marginBottom: "1.25rem",
            border: "1px solid rgba(255,255,255,0.25)",
          }}>Get started today</div>
        </Reveal>
        <Reveal delay={90}>
          <h2 style={{
            fontSize: mobile ? 26 : 46, fontWeight: 800,
            color: c.white, marginBottom: "1rem",
            letterSpacing: mobile ? "-0.5px" : "-1.5px", lineHeight: 1.15,
          }}>
            Ready to accelerate your career?
          </h2>
        </Reveal>
        <Reveal delay={170}>
          <p style={{ fontSize: mobile ? 15 : 18, color: "rgba(255,255,255,0.74)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Join thousands of MBA students already getting guidance from India's top professionals.
          </p>
        </Reveal>
        <Reveal delay={250}>
          <button {...hoverLift(1.03)} style={{
            ...btnBase, background: c.white, color: c.violetDark,
            padding: mobile ? "14px 32px" : "16px 44px",
            fontSize: mobile ? 15 : 17, fontWeight: 700,
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
            justifyContent: "center",
            width: mobile ? "100%" : "auto",
          }}>
            Join Nextarium  ✦
          </button>
          <p style={{ marginTop: "1rem", fontSize: 13, color: "rgba(255,255,255,0.45)" }}>
            No credit card required · for students
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const MBA_YEARS = ["1st Year", "2nd Year", "Recent Graduate (< 1 yr)"];

// ─── Registration Drawer (side tab that stays visible while scrolling) ───────
function RegistrationDrawer({ open, onClose }) {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;
  const [values, setValues] = useState({ email: "", college: "", contact: "", mbaYear: "" });
  const [focused, setFocused] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const REQUIRED_FIELDS = ["email", "college", "contact", "mbaYear"];

  const update = (id, v) => {
    setValues(prev => ({ ...prev, [id]: v }));
    if (v.trim()) setErrors(prev => ({ ...prev, [id]: false }));
  };

  const handleSubmit = () => {
    const nextErrors = {};
    REQUIRED_FIELDS.forEach(id => { nextErrors[id] = !values[id] || !values[id].trim(); });
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    setSubmitted(true);
  };

  const inputStyle = (id) => ({
    width: "100%", padding: "12px 14px", fontSize: 14, fontFamily: "inherit",
    color: c.text, background: c.cardBg,
    border: `1.5px solid ${errors[id] ? "#DC2626" : focused === id ? c.violet : c.border}`,
    borderRadius: 10, outline: "none",
    boxShadow: errors[id] ? "0 0 0 4px rgba(220,38,38,0.12)" : focused === id ? `0 0 0 4px ${c.violet}18` : "none",
    transition: "all 0.15s", boxSizing: "border-box",
    cursor: id === "mbaYear" ? "pointer" : "text",
  });

  const errorText = (id, message) => errors[id] ? (
    <span style={{ display: "block", fontSize: 12, color: "#DC2626", marginTop: 5 }}>{message}</span>
  ) : null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)",
          backdropFilter: "blur(2px)", zIndex: 998,
          opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.25s",
        }}
      />
      {/* Panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, height: "100vh",
        width: mobile ? "100%" : 400, maxWidth: "100vw",
        background: c.cardBg, zIndex: 999,
        boxShadow: "-12px 0 40px rgba(0,0,0,0.18)",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s ease",
        display: "flex", flexDirection: "column",
        overflowY: "auto",
      }}>
        <div style={{ background: c.gradHero, padding: "1.75rem 1.75rem 1.5rem", position: "relative", overflow: "hidden", flexShrink: 0 }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(6,182,212,0.25)", filter: "blur(30px)" }} />
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 16, right: 16, width: 32, height: 32, borderRadius: "50%",
              background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)",
              color: c.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            }}
          ><X size={16} /></button>
          <div style={{ marginBottom: "0.9rem" }}><LogoMark size={48} /></div>
          <h2 style={{ fontSize: 21, fontWeight: 800, color: c.white, margin: 0, letterSpacing: "-0.5px" }}>
            Get matched with an expert
          </h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.78)", marginTop: 6, lineHeight: 1.5 }}>
            Tell us a bit about yourself and we'll pair you with the right mentor.
          </p>
        </div>

        <div style={{ padding: "1.75rem", flex: 1 }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "2rem 0.5rem" }}>
              <div style={{
                width: 52, height: 52, borderRadius: "50%", background: c.gradPrimary,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 1.1rem", fontSize: 22,
              }}>✓</div>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: c.text, marginBottom: 8 }}>You're on the list!</h3>
              <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.6, marginBottom: 18 }}>
                We'll reach out to {values.email} with your first expert match shortly.
              </p>
              <button
                onClick={() => { setSubmitted(false); setValues({ email: "", college: "", contact: "", mbaYear: "" }); setErrors({}); }}
                style={{ border: "none", background: "none", color: c.violet, fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "underline" }}
              >Submit another response</button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <label style={{ display: "block" }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 6 }}>Email address <span style={{ color: "#DC2626" }}>*</span></span>
                <input type="email" required placeholder="you@example.com" value={values.email}
                  onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                  onChange={e => update("email", e.target.value)} style={inputStyle("email")} />
                {errorText("email", "Email address is required")}
              </label>
              <label style={{ display: "block" }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 6 }}>College name <span style={{ color: "#DC2626" }}>*</span></span>
                <input type="text" required placeholder="e.g. IIM Ahmedabad" value={values.college}
                  onFocus={() => setFocused("college")} onBlur={() => setFocused(null)}
                  onChange={e => update("college", e.target.value)} style={inputStyle("college")} />
                {errorText("college", "College name is required")}
              </label>
              <label style={{ display: "block" }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 6 }}>Contact number <span style={{ color: "#DC2626" }}>*</span></span>
                <input type="tel" required placeholder="+91 98765 43210" value={values.contact}
                  onFocus={() => setFocused("contact")} onBlur={() => setFocused(null)}
                  onChange={e => update("contact", e.target.value)} style={inputStyle("contact")} />
                {errorText("contact", "Contact number is required")}
              </label>
              <label style={{ display: "block" }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: c.text, marginBottom: 6 }}>MBA year <span style={{ color: "#DC2626" }}>*</span></span>
                <div style={{ position: "relative" }}>
                  <select required value={values.mbaYear} onFocus={() => setFocused("mbaYear")} onBlur={() => setFocused(null)}
                    onChange={e => update("mbaYear", e.target.value)} style={{ ...inputStyle("mbaYear"), appearance: "none" }}>
                    <option value="" disabled>Select your year</option>
                    {MBA_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                  <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: c.textMuted, fontSize: 12 }}>▾</span>
                </div>
                {errorText("mbaYear", "Please select your MBA year")}
              </label>
              <button
                onClick={handleSubmit}
                style={{
                  marginTop: 6, border: "none", borderRadius: 10, cursor: "pointer",
                  background: c.gradPrimary, color: c.white, fontWeight: 700, fontSize: 14,
                  padding: "13px 20px", boxShadow: `0 8px 24px ${c.violet}33`,
                }}
              >Join NEXTARIUM ✦</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Floating Registration Tab ────────────────────────────────────────────────
function RegistrationTab({ onClick }) {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;
  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed", top: "50%", right: 0, transform: "translateY(-50%)",
        zIndex: 997, border: "none", cursor: "pointer",
        background: c.gradPrimary, color: c.white,
        padding: mobile ? "12px 7px" : "16px 10px", borderRadius: "12px 0 0 12px",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        animation: "gentleGlow 3.2s ease-in-out infinite",
        writingMode: "vertical-rl",
        fontSize: mobile ? 11 : 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
      }}
    >
      <span style={{ transform: "rotate(180deg)" }}>Registration</span>
    </button>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const w = useWidth();
  const c = useTheme();
  const mobile = w < 700;

  return (
    <footer style={{ background: "#0F172A", padding: mobile ? "1.5rem 1.25rem" : "2rem 3rem" }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        display: "flex", flexDirection: mobile ? "column" : "row",
        justifyContent: "space-between", alignItems: mobile ? "flex-start" : "center",
        gap: mobile ? "0.85rem" : 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <LogoMark size={36} />
          <span style={{ fontSize: 17, fontWeight: 800, background: c.gradPrimary, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>NEXTARIUM</span>
          <span style={{ marginLeft: 6, fontSize: 13, color: "rgba(255,255,255,0.32)" }}>© 2025</span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Privacy", "Terms", "Contact"].map(item => (
            <a key={item} href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.42)", textDecoration: "none" }}>{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Global motion & polish ────────────────────────────────────────────────────
function GlobalStyle() {
  return (
    <style>{`
      @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }
      @keyframes softPulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.55; transform: scale(0.85); } }
      @keyframes gentleGlow { 0%,100% { box-shadow: -4px 4px 20px rgba(37,99,235,0.35); } 50% { box-shadow: -4px 4px 28px rgba(37,99,235,0.55); } }
      @keyframes menuSlide { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
      html { scroll-behavior: smooth; }
      * { -webkit-tap-highlight-color: transparent; }
      button, a { transition: transform 0.15s cubic-bezier(0.16,1,0.3,1); }
      button:active { transform: scale(0.96); }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
      }
    `}</style>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function NextariumLanding() {
  const [regOpen, setRegOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const palette = dark ? darkColors : lightColors;
  const themeValue = { ...palette, dark, toggleDark: () => setDark(d => !d) };

  return (
    <ThemeContext.Provider value={themeValue}>
      <div style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        color: palette.text, background: palette.bg, minHeight: "100vh",
        overflowX: "hidden",
        width: "100%",
        maxWidth: "100vw",
        transition: "background 0.3s ease, color 0.3s ease",
      }}>
        <GlobalStyle />
        <Nav />
        <Hero />
        <Stats />
        <LearningFramework />
        <ProjectCycle />
        <HowItWorks />
        <CTA />
        <Footer />
        <RegistrationTab onClick={() => setRegOpen(true)} />
        <RegistrationDrawer open={regOpen} onClose={() => setRegOpen(false)} />
      </div>
    </ThemeContext.Provider>
  );
}
