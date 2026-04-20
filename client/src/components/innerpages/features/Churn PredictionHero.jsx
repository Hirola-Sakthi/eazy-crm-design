import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Play,
  Rocket,
  ShieldCheck,
  Zap,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  BarChart2,
  ArrowUpRight,
  CheckCircle2,
  Upload,
  MessageSquare,
  Star,
  Sparkles,
  ChevronRight,
  Globe,
  Clock,
  Activity,
} from "lucide-react";


const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 8 + 3,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 14 + 8,
  delay: Math.random() * 7,
  opacity: Math.random() * 0.4 + 0.08,
}));

const ORBS = [
  { id: 0, color: "#1338be", size: 600, x: -5,  y: -15, blur: 110 },
  { id: 1, color: "#1338be", size: 480, x: 75,  y: 55,  blur: 130 },
  { id: 2, color: "#1338be", size: 380, x: 35,  y: 85,  blur: 90  },
  { id: 3, color: "#1338be", size: 300, x: 88,  y:  5,  blur: 80  },
];

const KPI_DATA = [
  {
    label: "Revenue",
    value: "$84.2K",
    badge: "8.4%",
    up: true,
    Icon: DollarSign,
    iconColor: "#fff",
    iconBg: "#1338be",
  },
  {
    label: "Users",
    value: "12,480",
    badge: "5.1%",
    up: true,
    Icon: Users,
    iconColor: "#fff",
    iconBg: "#1338be",
  },
  {
    label: "Churn",
    value: "1.2%",
    badge: "0.3%",
    up: false,
    Icon: Activity,
    iconColor: "#fff",
    iconBg: "#1338be",
  },
];

const ACTIVITY_DATA = [
  {
    name: "cghartyu",
    action: "Upgraded to Pro",
    time: "2m",
    color: "#fff",
    bg: "#1338be",
    Icon: ArrowUpRight,
  },
  {
    name: "Dev Team",
    action: "Deployed v2.4.1",
    time: "14m",
    color: "#fff",
    bg: "#1338be",
    Icon: Upload,
  },
  {
    name: "Raj K.",
    action: "Submitted feedback",
    time: "1h",
    color: "#fff",
    bg: "#1338be",
    Icon: MessageSquare,
  },
];

const FEATURES = [
  { Icon: CheckCircle2, text: "No credit card required" },
  { Icon: Globe,        text: "Available worldwide" },
  { Icon: Clock,        text: "Setup in 2 minutes" },
];

export default function ChurnPredictionHero() {
  const heroRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);
  const [loaded,  setLoaded]  = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current && heroRef.current.getBoundingClientRect().bottom > 0)
        setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero" ref={heroRef}>

      {/* ── Background orbs ── */}
      <div className="hero__bg-layer" style={{ transform: `translateY(${scrollY * 0.38}px)` }}>
        {ORBS.map((o) => (
          <div key={o.id} className={`hero__orb orb-${o.id}`}
            style={{ width: o.size, height: o.size, left: `${o.x}%`, top: `${o.y}%`,
              background: o.color, filter: `blur(${o.blur}px)` }} />
        ))}
      </div>

      <div className="hero__grid" />
      <div className="hero__dots" />

      {/* Particles */}
      <div className="hero__particles">
        {PARTICLES.map((p) => (
          <div key={p.id} className="hero__particle"
            style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`,
              opacity: p.opacity, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }} />
        ))}
      </div>

      <div className="hero__stripe s1" />
      <div className="hero__stripe s2" />

      {/* ── Left Content ── */}
      <div className="hero__content" style={{ transform: `translateY(${scrollY * 0.13}px)` }}>

        {/* Badge */}
        <div className={`hero__badge ${loaded ? "vis" : ""}`}>
          <Sparkles size={13} className="badge-icon" />
          Now in public beta — try it free
          <ChevronRight size={14} className="badge-arrow" />
        </div>

        {/* Headline */}
        <h1 className={`hero__title ${loaded ? "vis" : ""}`}>
          <span className="tl tl1">Design smarter,</span>
          <span className="tl tl2">ship <em>faster.</em></span>
        </h1>

        {/* Sub */}
        <p className={`hero__sub ${loaded ? "vis" : ""}`}>
          The all-in-one platform that empowers modern teams to move from
          concept to production — beautifully, reliably, at scale.
        </p>

        {/* CTA */}
        <div className={`hero__cta ${loaded ? "vis" : ""}`}>
          <button className="btn btn-primary">
            Start building free
            <ArrowRight size={16} strokeWidth={2} />
          </button>
          <button className="btn btn-outline">
            <Play size={14} strokeWidth={2} fill="currentColor" />
            Watch demo
          </button>
        </div>

        {/* Feature micro-list */}
        <div className={`hero__features ${loaded ? "vis" : ""}`}>
          {FEATURES.map(({ Icon, text }) => (
            <span key={text} className="feature-item">
              <Icon size={13} strokeWidth={2.2} className="feature-icon" />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* ── Right Visual ── */}
      <div className={`hero__visual ${loaded ? "vis" : ""}`}
        style={{ transform: `translateY(${scrollY * 0.18}px)` }}>

        <div className="mockup">
          {/* Title bar */}
          <div className="mockup-bar">
            <span /><span /><span />
            <div className="mockup-bar-title">
              <BarChart2 size={13} color="#1338be" />
              <span>Analytics Dashboard</span>
            </div>
          </div>

          <div className="mockup-body">

            {/* KPI row */}
            <div className="kpi-row">
              {KPI_DATA.map(({ label, value, badge, up, Icon, iconColor, iconBg }) => (
                <div key={label} className="kpi-card">
                  <div className="kpi-top">
                    <span className="kpi-label">{label}</span>
                    <div className="kpi-icon-wrap" style={{ background: iconBg }}>
                      <Icon size={12} color={iconColor} strokeWidth={2.2} />
                    </div>
                  </div>
                  <span className="kpi-value">{value}</span>
                  <span className={`kpi-badge ${up ? "up" : "dn"}`}>
                    {up
                      ? <TrendingUp size={9} strokeWidth={2.5} />
                      : <TrendingDown size={9} strokeWidth={2.5} />
                    }
                    {badge}
                  </span>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="chart-box">
              <div className="chart-header">
                <div className="chart-title">
                  <BarChart2 size={12} color="#1338be" />
                  Monthly Revenue
                </div>
                <span className="chart-range">Last 6 months</span>
              </div>
              <svg viewBox="0 0 280 72" preserveAspectRatio="none" style={{ width: "100%", height: "64px" }}>
                <defs>
                  <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1338be" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#1338be" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 60 C38 52,58 34,86 38 C114 44,136 20,162 16 C188 12,224 26,280 8 L280 72 L0 72Z"
                  fill="url(#cg)" />
                <path d="M0 60 C38 52,58 34,86 38 C114 44,136 20,162 16 C188 12,224 26,280 8"
                  fill="none" stroke="#1338be" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="280" cy="8" r="4" fill="#1338be" />
                <circle cx="162" cy="16" r="3" fill="#1338be" opacity="0.5" />
              </svg>
            </div>

            {/* Activity */}
            <div className="activity-header">
              <Activity size={12} color="#1338be" />
              <span>Recent activity</span>
            </div>
            <div className="activity-list">
              {ACTIVITY_DATA.map(({ name, action, time, color, bg, Icon }) => (
                <div key={name} className="activity-item">
                  <div className="activity-av" style={{ background: bg, color }}>
                    <Icon size={13} strokeWidth={2.2} />
                  </div>
                  <div className="activity-text">
                    <strong>{name}</strong>
                    <span>{action}</span>
                  </div>
                  <div className="activity-time-wrap">
                    <Clock size={9} color="#1338be" />
                    <span className="activity-time">{time} ago</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Floating pill badges */}
        <div className="pill p1">
          <Rocket size={13} color="#1338be" />
          Just deployed
        </div>
        <div className="pill p2">
          <ShieldCheck size={13} color="#1338be" />
          99.9% uptime
        </div>
        <div className="pill p3">
          <Zap size={13} color="#1338be" />
          10× faster
        </div>
      </div>

      {/* Bottom wave */}
      <div className="hero__wave">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,50 C360,100 1080,0 1440,50 L1440,90 L0,90Z" fill="#eff6ff" opacity="0.7" />
          <path d="M0,70 C480,10 960,90 1440,65 L1440,90 L0,90Z" fill="#dbeafe" opacity="0.45" />
        </svg>
      </div>

    </section>
  );
}