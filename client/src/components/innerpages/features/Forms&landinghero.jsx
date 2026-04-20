import { useEffect, useRef, useState } from "react";
import {
  MousePointer2, LayoutTemplate, Inbox, FilePen, FlaskConical, Zap,
  PanelsTopLeft, Link2, BarChart3, Smartphone, Globe, TestTubeDiagonal,
  ArrowRight, Star, Rocket, Target, Layers, RefreshCcw,
  Mail, ClipboardList, Eye, ShieldCheck, CheckCircle2,
  ChevronDown, ChevronUp,
} from "lucide-react";


/* ═══════════════════════════════════════
   HOOKS
═══════════════════════════════════════ */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* Smooth CSS-driven parallax on scroll */
function useParallax(speed = 0.12) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const mid = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translateY(${mid * speed}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);
  return ref;
}

/* ═══════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════ */
function Counter({ to, suffix = "" }) {
  const [val, setVal] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const inc = to / 55;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= to) { setVal(to); clearInterval(t); }
      else setVal(Math.floor(cur));
    }, 18);
    return () => clearInterval(t);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ═══════════════════════════════════════
   FAQ ITEM
═══════════════════════════════════════ */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? " faq-open" : ""}`}>
      <button className="faq-trigger" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="faq-chevron">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>
      <div className="faq-body"><p>{a}</p></div>
    </div>
  );
}

/* ═══════════════════════════════════════
   FEATURE CARD
═══════════════════════════════════════ */
function FeatureCard({ icon: Icon, title, desc, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`feat-card${inView ? " in-view" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="feat-icon">
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <h4 className="feat-title">{title}</h4>
      <p className="feat-desc">{desc}</p>
    </div>
  );
}

/* ═══════════════════════════════════════
   HOW STEP
═══════════════════════════════════════ */
function HowStep({ icon: Icon, num, title, desc, delay = 0, last = false }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`how-step${inView ? " in-view" : ""}`}
      style={{ transitionDelay: `${delay}ms`, position: "relative" }}
    >
      <div className="how-step-num">{num}</div>
      <div className="how-step-icon">
        <Icon size={28} strokeWidth={1.6} />
      </div>
      <h4>{title}</h4>
      <p>{desc}</p>
      {!last && <div className="how-connector" />}
    </div>
  );
}

/* ═══════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════ */
export default function LandingPage() {
  /* Parallax refs for heading blocks */
  const heroParallax   = useParallax(0.16);
  const formsParallax  = useParallax(0.10);
  const lpParallax     = useParallax(-0.10);

  /* In-view reveal refs */
  const [impRef, impIn] = useInView();
  const [ctaRef, ctaIn] = useInView();

  /* ── DATA ─────────────────────────── */
  const formFeats = [
    { icon: MousePointer2,  title: "Drag-and-Drop Builder",   desc: "Create powerful forms visually with 20+ field types — no coding, no waiting." },
    { icon: LayoutTemplate, title: "Ready-Made Templates",    desc: "Launch with pre-built templates for leads, registrations, feedback, and more." },
    { icon: Inbox,          title: "Submission Management",   desc: "Centralised real-time dashboard to track, filter, and act on every response." },
    { icon: FilePen,        title: "Draft & Version Control", desc: "Save, iterate, and publish only after approval — total team control." },
    { icon: FlaskConical,   title: "A/B Testing",             desc: "Test form variants, measure conversion rates, and optimise with real data." },
    { icon: Zap,            title: "Instant CRM Capture",     desc: "Every submission becomes a CRM lead with automated follow-up triggers." },
  ];

  const lpFeats = [
    { icon: PanelsTopLeft,    title: "Visual Page Builder",   desc: "Design stunning landing pages with a no-code drag-and-drop editor." },
    { icon: LayoutTemplate,   title: "Conversion Templates",  desc: "Professionally designed for ads, webinars, launches, and events." },
    { icon: Globe,            title: "Public Custom URLs",    desc: "Publish with branded links, accessible anywhere across all channels." },
    { icon: TestTubeDiagonal, title: "A/B Page Testing",      desc: "Identify winning layouts and CTAs with real user behaviour data." },
    { icon: BarChart3,        title: "Analytics & Tracking",  desc: "Full funnel visibility — visits, conversions, drop-offs, engagement." },
    { icon: Link2,            title: "CRM Integration",       desc: "Submissions sync instantly with automated routing and workflow triggers." },
  ];

  const steps = [
    { icon: Layers,     num: "01", title: "Build Your Form or Page",  desc: "Use the drag-and-drop editor to design forms and landing pages in minutes." },
    { icon: Globe,      num: "02", title: "Publish & Share",          desc: "Go live with a custom URL and distribute across all your marketing channels." },
    { icon: Target,     num: "03", title: "Capture Leads Instantly",  desc: "Every submission syncs to your CRM in real time — zero manual work." },
    { icon: RefreshCcw, num: "04", title: "Automate & Convert",       desc: "Trigger follow-ups, assign leads, and close faster with workflow automation." },
  ];

  const stripItems = [
    { icon: Smartphone,    text: "100% Mobile Responsive" },
    { icon: ShieldCheck,   text: "Secure & Fast Hosting" },
    { icon: ClipboardList, text: "Custom Branded URLs" },
    { icon: Mail,          text: "Auto Follow-up Emails" },
  ];

  const faqs = [
    { q: "Can I create forms without coding?",                     a: "Yes. The Eazy CRM's drag-and-drop builder lets anyone create and publish forms without any technical knowledge." },
    { q: "Do landing pages integrate with the CRM automatically?", a: "Absolutely. Every form submission on a landing page is instantly captured and created as a lead or contact in your CRM." },
    { q: "Can I run A/B tests on landing pages?",                  a: "Yes. You can create multiple page variations and track performance to identify the best-converting version." },
    { q: "Are the landing pages mobile-friendly?",                 a: "All pages built in The Eazy CRM are fully responsive and optimized for every screen size." },
    { q: "Can I trigger workflows from form submissions?",         a: "Yes — form submissions can trigger automated workflows like lead assignment, email responses, and follow-up tasks." },
  ];

  /* Avatar gradient pairs — blue only */
  const avatarGrads = [
    "linear-gradient(135deg,#1535b0,#2b5be8)",
    "linear-gradient(135deg,#0f1e8a,#1a47cc)",
    "linear-gradient(135deg,#2b5be8,#4472ff)",
    "linear-gradient(135deg,#1a47cc,#3b55f0)",
  ];

  return (
    <div className="lp-root">

      {/* ════════════════════════════════
          HERO
      ════════════════════════════════ */}
      <section className="hero">
        {/* Backgrounds */}
        <div className="hero-bg" />
        <div className="hero-grid" />

        {/* Animated orbs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />

        {/* Rotating rings */}
        <div className="hero-ring" />
        <div className="hero-ring hero-ring-2" />

        {/* Parallax content */}
        <div ref={heroParallax} className="hero-content" style={{ willChange: "transform" }}>

          <div className="hero-badge">
            <Star size={13} />
            All-in-One Lead Capture Platform
          </div>

          <h1 className="hero-title">
            Capture, Qualify<br />
            <span className="hero-title-accent">&amp; Convert</span><br />
            — All in One Place
          </h1>

          <p className="hero-sub">
            Turn every visitor into a qualified lead with smart forms and
            high-converting landing pages built directly into your CRM.
          </p>

          <div className="hero-btns">
            <a href="#" className="btn-primary">
              Start Free Trial <ArrowRight size={18} />
            </a>
            <a href="#" className="btn-ghost">
              <Eye size={17} /> Watch Demo
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              {["S", "R", "A", "P"].map((t, i) => (
                <div key={i} className="trust-avatar" style={{ background: avatarGrads[i] }}>
                  {t}
                </div>
              ))}
            </div>
            <span><strong>2,400+</strong> teams growing with TheEazy CRM</span>
          </div>
        </div>

        {/* Floating mockup cards */}
        <div className="hero-mockup">
          {/* Card 1 */}
          <div className="mockup-card">
            <div className="mc-pulse" />
            <div className="mc-row">
              <div className="mc-icon"><Zap size={18} color="#fff" /></div>
              <div>
                <span className="mc-title">New Lead Captured</span>
                <span className="mc-sub">priya@startup.com — just now</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="mockup-card">
            <div className="bar-label">
              <span>Conversion Rate</span>
              <span>68%</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="mockup-card">
            <div className="mc-check">
              <CheckCircle2 size={20} color="#86efac" />
              Workflow triggered
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="hero-scroll-hint">
          <div className="scroll-dot" />
          <span>Scroll to explore</span>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ════════════════════════════════
          FORM BUILDER
      ════════════════════════════════ */}
      <section className="section-forms">
        <div className="section-forms-bg" />
        <div className="section-forms-grid" />

        <div className="lp-container section-forms-inner">
          {/* Parallax heading */}
          <div ref={formsParallax} style={{ willChange: "transform" }}>
            <div className="section-tag">
              <MousePointer2 size={13} />
              Smart Form Builder
            </div>
            <h2 className="section-title">
              Build Intelligent Forms<br />That Capture High-Quality Leads
            </h2>
            <p className="section-sub">
              Go beyond simple data capture. Create smart, dynamic, conversion-optimised forms
              that adapt to user behaviour and feed structured data directly into your CRM.
            </p>
          </div>

          <div className="feat-grid">
            {formFeats.map((f, i) => (
              <FeatureCard key={i} {...f} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ════════════════════════════════
          LANDING PAGES
      ════════════════════════════════ */}
      <section className="section-lp">
        <div className="section-lp-bg" />
        <div className="section-lp-lines" />

        <div className="lp-container">
          {/* Parallax heading */}
          <div ref={lpParallax} style={{ willChange: "transform" }}>
            <div className="section-tag">
              <PanelsTopLeft size={13} />
              Landing Pages
            </div>
            <h2 className="section-title">
              Landing Pages<br />That Convert
            </h2>
            <p className="section-sub">
              Build, customise, and launch conversion-focused pages using a visual editor,
              pre-built templates, and real-time CRM integrations.
            </p>
          </div>

          <div className="feat-grid">
            {lpFeats.map((f, i) => (
              <FeatureCard key={i} {...f} delay={i * 80} />
            ))}
          </div>

          <div className="lp-strip">
            {stripItems.map(({ icon: Icon, text }, i) => (
              <div key={i} className="lp-strip-item">
                <Icon size={18} strokeWidth={1.8} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════ */}
      <section className="section-how">
        <div className="section-how-bg" />
        <div className="section-how-dots" />

        <div className="lp-container">
          <div className="section-tag">
            <Rocket size={13} />
            How It Works
          </div>
          <h2 className="section-title">
            From Visitor to Closed Deal<br />in Four Simple Steps
          </h2>

          <div className="how-steps">
            {steps.map((s, i) => (
              <HowStep
                key={i} {...s}
                delay={i * 100}
                last={i === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ════════════════════════════════
          IMPACT
      ════════════════════════════════ */}
      <section className="section-impact">
        <div className="section-impact-bg" />

        <div className="lp-container">
          <div
            ref={impRef}
            className={`impact-inner${impIn ? " in-view" : ""}`}
          >
            {/* Left text */}
            <div>
              <div className="section-tag">
                <Star size={13} />
                Real-World Impact
              </div>
              <h2 className="section-title">
                How a Marketing Team<br />
                Increased Conversions by{" "}
                <span style={{
                  background: "linear-gradient(135deg,#7096ff,#a0baff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>3×</span>
              </h2>
              <p className="impact-body">
                A Bangalore-based digital marketing agency was using separate tools for forms,
                landing pages, and CRM. Leads were delayed, follow-ups were inconsistent, and
                data was scattered.
              </p>
              <p className="impact-body">
                After switching to The Eazy CRM, they built landing pages with integrated forms
                and automated lead routing. Every submission triggered instant follow-ups —
                conversion rates tripled within three months.
              </p>
              <div className="impact-tags">
                <span><CheckCircle2 size={14} /> Instant Lead Routing</span>
                <span><CheckCircle2 size={14} /> Automated Follow-ups</span>
                <span><CheckCircle2 size={14} /> Unified Data View</span>
              </div>
            </div>

            {/* Right stat card */}
            <div className="impact-stat-card">
              <div className="isc-num"><Counter to={3} suffix="×" /></div>
              <div className="isc-label">Conversion Increase</div>
              <div className="isc-sub">within 3 months</div>
              <div className="isc-divider" />
              <div className="isc-row">
                <div>
                  <div className="isc-mini-num"><Counter to={90} suffix="%" /></div>
                  <div className="isc-mini-label">Faster Follow-up</div>
                </div>
                <div>
                  <div className="isc-mini-num"><Counter to={100} suffix="%" /></div>
                  <div className="isc-mini-label">Lead Accuracy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ════════════════════════════════
          FAQ
      ════════════════════════════════ */}
      <section className="section-faq">
        <div className="section-faq-bg" />

        <div className="lp-container">
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-tag" style={{ display: "inline-flex" }}>
              <ClipboardList size={13} />
              FAQ
            </div>
            <h2 className="section-title">Frequently Asked<br />Questions</h2>
          </div>

          <div className="faq-list">
            {faqs.map((item, i) => (
              <FaqItem key={i} {...item} />
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ════════════════════════════════
          CTA
      ════════════════════════════════ */}
      <section className="section-cta">
        <div className="section-cta-bg" />
        <div className="section-cta-grid" />

        <div className="lp-container">
          <div
            ref={ctaRef}
            className={`cta-content${ctaIn ? " in-view" : ""}`}
          >
            <div className="section-tag" style={{ display: "inline-flex" }}>
              <Rocket size={13} />
              Get Started Today
            </div>
            <h2 className="cta-title">
              Capture, Convert &amp; Scale<br />— All in One Place
            </h2>
            <p className="cta-sub">
              TheEazy CRM turns every visitor into an opportunity.
              Join 2,400+ teams already growing faster.
            </p>
            <div className="cta-btns">
              <a href="#" className="btn-primary">
                Start Free Trial <ArrowRight size={18} />
              </a>
              <a href="#" className="btn-ghost">
                <Eye size={17} /> See Forms Demo
              </a>
            </div>
            <p className="cta-note">
              No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}