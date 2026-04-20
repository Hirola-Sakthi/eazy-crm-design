 import { useEffect, useRef } from "react";
 
 const AI_FEATURES = [
   

  // Sales AI
  "LEAD SUMMARY AGENT",
  "LEAD SCORING AGENT",
  "DEAL SUMMARY AGENT",
  "CALL SCRIPT AGENT",
  "EMAIL DRAFTING AGENT",
  "SALES FORECASTING AGENT",

  // Customer AI
  "CHURN PREDICTION MODEL",
  "CUSTOMER HISTORY SUMMARISER",
  "RENEWAL REMINDER AGENT",
  "FEEDBACK ANALYSER",
  "AI TALK TRACKS",
  "AI CSM ENGINE",

  // Operations AI
  "INVENTORY FORECAST AGENT",
  "PRODUCTIVITY FORECAST",
  "NOTES SUMMARISER",
  "TASK SUMMARISER",
  "RECEIPT OCR AGENT",

  // Intelligence Platform
  "ZUNO UNIFIED CHAT",
  "HELIX INTELLIGENCE",
  "WHAT-IF SIMULATOR",
  "AI INSIGHTS MODEL",
  "AI AUDIT TRAIL",
  "OVERALL BUSINESS SUMMARY",
];

const buildRow = (arr) =>
  [...arr, ...arr].map((f) => `• ${f}`).join("  \u00A0  ");

const WhyChooseSection = () => {
  const row1Ref      = useRef(null);
  const rafRef       = useRef(null);
  const zunoRef      = useRef(null);
  const triggeredRef = useRef(false);

  /* ── Marquee — constant speed ── */
  useEffect(() => {
    const row1 = row1Ref.current;
    if (!row1) return;

    let x1 = 0, lastTs = null;
    const BASE = 0.024;

    const tick = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(ts - lastTs, 32);
      lastTs = ts;
      x1 -= BASE * dt;
      const h1 = row1.scrollWidth / 2;
      if (x1 <= -h1) x1 += h1;
      row1.style.transform = `translateX(${x1.toFixed(2)}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* ── Zuno AI — slides in from RIGHT ── */
  useEffect(() => {
    const el = zunoRef.current;
    if (!el) return;

    const TRANS = "transform 1.1s cubic-bezier(0.16,1,0.3,1), opacity 1s ease";

    const reset = () => {
      el.style.transition = "none";
      el.style.transform  = "translateX(110%)";
      el.style.opacity    = "0";
      el.classList.remove("line-in");
    };

    const flyIn = (withAccent) => {
      el.style.transition = TRANS;
      el.style.transform  = "translateX(0)";
      el.style.opacity    = "1";
      if (withAccent) {
        setTimeout(() => {
          el.classList.add("line-in");
          el.style.animation = "wce-shimmer 3.6s linear infinite";
        }, 500);
      }
    };

    const flyOut = () => {
      el.style.transition = TRANS;
      el.style.transform  = "translateX(110%)";
      el.style.opacity    = "0";
      el.classList.remove("line-in");
    };

    reset();

    const timers = [];

    const triggerOnce = () => {
      if (triggeredRef.current) return;
      triggeredRef.current = true;

      flyIn(false);
      timers.push(setTimeout(() => {
        flyOut();
        timers.push(setTimeout(() => flyIn(true), 1100));
      }, 2500));
    };

    const onScroll = () => {
      triggerOnce();
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const autoTimer = setTimeout(triggerOnce, 1800);

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(autoTimer);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section className="wce-section">

      <div className="wce-orb wce-orb--1" />
      <div className="wce-orb wce-orb--2" />

      <div className="wce-eyebrow">
        <span className="wce-eyebrow-dot" />
        AI-Powered CRM
      </div>

      <h2 className="wce-title">
        <span className="wce-title-pill">Why</span> Choose<br />Eazy CRM
      </h2>

      <p className="wce-desc">
        We combine creativity, technology, and strategy to deliver powerful
        digital experiences that drive engagement, innovation, and measurable
        business growth.
      </p>

      <div className="wce-marquee-wrapper">
        <div className="wce-fade-l" />
        <div className="wce-fade-r" />
        <div ref={row1Ref} className="wce-marquee-row">
          {buildRow(AI_FEATURES)}
        </div>
      </div>

      {/* Zuno AI slides in from the RIGHT */}
      <div className="wce-split-stage">
        <span ref={zunoRef} className="wce-zuno">Zuno AI</span>
      </div>

    </section>
  );
};

export default WhyChooseSection;