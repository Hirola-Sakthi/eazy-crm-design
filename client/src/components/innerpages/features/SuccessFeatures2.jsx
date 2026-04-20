import React, { useEffect, useRef, useCallback } from "react";
import { Palette, LifeBuoy, Shield, Package } from "lucide-react";

const features = [
  {
    id: 1,
    num: "01",
    title: "Unlimited Colors",
    desc: "Craft your brand identity with a full-spectrum palette. Every hue and shade, fully under your control.",
    icon: Palette,
  },
  {
    id: 2,
    num: "02",
    title: "Endless Support",
    desc: "Round-the-clock assistance so your business never hits a wall. We are with you every step.",
    icon: LifeBuoy,
  },
  {
    id: 3,
    num: "03",
    title: "Smart Security",
    desc: "Military-grade protection adapting to threats in real time. Your data, always fortified.",
    icon: Shield,
  },
  {
    id: 4,
    num: "04",
    title: "Product Delivery",
    desc: "Lightning-fast logistics engine that gets your product to the right hands at the right time.",
    icon: Package,
  },
];

/* ─────────────────────────────────────────
   PARALLAX DEPTH CONFIG
   Each key maps to a CSS selector and a
   multiplier for how much it moves.
───────────────────────────────────────── */
const PARALLAX_LAYERS = [
  { selector: ".sf-blob-1",      depth: 0.022 },
  { selector: ".sf-blob-2",      depth: 0.018 },
  { selector: ".sf-blob-3",      depth: 0.030 },
  { selector: ".sf-circle-1",    depth: 0.012 },
  { selector: ".sf-circle-2",    depth: 0.016 },
  { selector: ".sf-circle-3",    depth: 0.020 },
  { selector: ".sf-dot-1",       depth: 0.035 },
  { selector: ".sf-dot-2",       depth: 0.028 },
  { selector: ".sf-dot-3",       depth: 0.040 },
  { selector: ".sf-dot-4",       depth: 0.032 },
  { selector: ".sf-dot-5",       depth: 0.025 },
  { selector: ".sf-ring-rotate", depth: 0.015 },
];

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function SuccessFeatures2() {
  const rootRef   = useRef(null);
  const cardsRef  = useRef([]);
  const rafRef    = useRef(null);
  const mouseRef  = useRef({ x: 0, y: 0 });
  const layerRefs = useRef([]);

  /* ── Resolve parallax elements once on mount ── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    layerRefs.current = PARALLAX_LAYERS.map(({ selector, depth }) => ({
      el: root.querySelector(selector),
      depth,
    })).filter(({ el }) => el !== null);
  }, []);

  /* ── Mouse-move parallax (RAF-throttled) ── */
  const handleMouseMove = useCallback((e) => {
    const root = rootRef.current;
    if (!root) return;
    const { left, top, width, height } = root.getBoundingClientRect();
    /* normalised offset from centre: -1 → +1 */
    mouseRef.current = {
      x: ((e.clientX - left) / width  - 0.5) * 2,
      y: ((e.clientY - top)  / height - 0.5) * 2,
    };
  }, []);

  /* ── Per-card spotlight (track mouse per card) ── */
  const handleCardMouseMove = useCallback((e, card) => {
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const mx = ((e.clientX - left) / width)  * 100;
    const my = ((e.clientY - top)  / height) * 100;
    card.style.setProperty("--mx", `${mx}%`);
    card.style.setProperty("--my", `${my}%`);
  }, []);

  /* ── Animation loop for parallax ── */
  useEffect(() => {
    const tick = () => {
      const { x, y } = mouseRef.current;
      layerRefs.current.forEach(({ el, depth }) => {
        const tx = x * depth * 120;
        const ty = y * depth * 80;
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* ── Scroll-based card reveal (IntersectionObserver) ── */
  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  /* ── Attach mouse-move listener to section ── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => root.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  /* ─────────────────────────────────────── */
  return (
    <section className="sf-root" ref={rootRef}>

      {/* ── Decorative Parallax Background ── */}
      <div className="sf-parallax-layer" aria-hidden="true">
        {/* blobs */}
        <div className="sf-blob sf-blob-1" />
        <div className="sf-blob sf-blob-2" />
        <div className="sf-blob sf-blob-3" />

        {/* rings */}
        <div className="sf-circle sf-circle-1" />
        <div className="sf-circle sf-circle-2" />
        <div className="sf-circle sf-circle-3" />

        {/* rotating dashed ring */}
        <div className="sf-ring-rotate" />

        {/* floating dots */}
        <div className="sf-dot sf-dot-1" />
        <div className="sf-dot sf-dot-2" />
        <div className="sf-dot sf-dot-3" />
        <div className="sf-dot sf-dot-4" />
        <div className="sf-dot sf-dot-5" />
      </div>

      {/* ── Main Content ── */}
      <div className="sf-wrap">

        {/* HEADER */}
        <header className="sf-header">
          <div className="sf-badge">
            <span className="sf-badge-dot" />
            <span className="sf-badge-text">What We Offer</span>
          </div>

          <h1 className="sf-title">
            Our Offered <em>Services</em>
          </h1>

          <p className="sf-subtitle">
            Who are in extremely love with eco-friendly systems
            and sustainable solutions built to last.
          </p>
        </header>

        {/* FEATURE CARDS */}
        <div className="sf-grid">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                className="sf-card"
                ref={(el) => (cardsRef.current[i] = el)}
                onMouseMove={(e) => handleCardMouseMove(e, cardsRef.current[i])}
              >
                {/* ghost number */}
                <span className="sf-card-num" aria-hidden="true">
                  {f.num}
                </span>

                {/* icon */}
                <div className="sf-icon">
                  <Icon size={24} color="#ffffff" strokeWidth={1.75} />
                </div>

                {/* accent divider */}
                <div className="sf-divider" />

                {/* text */}
                <h3 className="sf-card-title">{f.title}</h3>
                <p className="sf-card-desc">{f.desc}</p>
              </div>
            );
          })}
        </div>

        {/* FOOTER CTA */}
        <div className="sf-footer">
          <button className="sf-btn sf-btn-primary">
            Explore All Services ↗
          </button>
          <button className="sf-btn sf-btn-ghost">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}