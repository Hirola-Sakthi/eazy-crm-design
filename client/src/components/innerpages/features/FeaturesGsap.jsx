import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./features.css";


gsap.registerPlugin(ScrollTrigger);

// ─── CDN assets ───────────────────────────────────────────
const CDN   = "https://cdn.prod.website-files.com/690a3d4b70be67fbdfcdc08a/";
const STAR  = CDN + "690a76826336a11ac7b3c5cf_star-blue.svg";
const AVT1  = CDN + "6913a137780297c88d9906b1_core_avatar.avif";
const AVT2  = CDN + "6913a13785367ccd43b4a2a9_core_avatar-two.avif";
const ICON1 = CDN + "690ba277509957a6b914585b_core-icon01.svg";
const ICON2 = CDN + "690ba27708f414a73f5ae566_core-icon02.svg";
const ICON3 = CDN + "690ba277d482b277090037ad_core-icon03.svg";

// ─── SVG fallbacks ────────────────────────────────────────
const S = (d) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);
const BellSVG   = () => S(<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>);
const CloudSVG  = () => S(<><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></>);
const ShieldSVG = () => S(<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>);
const LinkSVG   = () => S(<><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></>);
const ZapSVG    = () => S(<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>);

// ─── Feature data ─────────────────────────────────────────
const features = [
  { icon: <img src={ICON1} alt="" />, title: "Real-time analytics",   desc: "Gain actionable insights with our real-time analytics feature" },
  { icon: <img src={ICON2} alt="" />, title: "Mobile accessibility",  desc: "Manage your finances on the go with our mobile-friendly platform" },
  { icon: <img src={ICON3} alt="" />, title: "Customizable reports",  desc: "Streamline your financial processes with automated workflows" },
  { icon: <BellSVG />,               title: "Automated alerts",       desc: "Get notified instantly when key events or thresholds are triggered" },
  { icon: <CloudSVG />,              title: "Cloud synchronization",  desc: "Sync your data seamlessly across all platforms and devices" },
  { icon: <ShieldSVG />,             title: "Advanced security",      desc: "Enterprise-grade encryption and fraud detection built right in" },
  { icon: <LinkSVG />,               title: "Integration support",    desc: "Connect seamlessly with the tools your team already relies on" },
  { icon: <ZapSVG />,                title: "Performance insights",   desc: "Monitor and benchmark performance metrics in real time" },
];

// ─── Component ────────────────────────────────────────────
export default function CoreFeaturesWheel() {
  const cardRefs = useRef([]); // holds refs to cards

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);

    // simple initial state for all cards
    gsap.set(cards, { y: 30, opacity: 0, scale: 0.98 });

    // hide descriptions and buttons initially (collapsed state)
    cards.forEach((card) => {
      const desc = card.querySelector('.wheel-card-desc');
      const btn = card.querySelector('.wheel-card-btn');
      if (desc) gsap.set(desc, { height: 0, opacity: 0, overflow: 'hidden', display: 'block' });
      if (btn) gsap.set(btn, { height: 0, opacity: 0, overflow: 'hidden', display: 'block' });
    });

    // entrance animation (fade up)
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { y: 30, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 95%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // open/close logic: only one card open at a time
    let currentOpen = -1;
    const openCard = (index) => {
      if (currentOpen === index) return;
      cards.forEach((card, i) => {
        const desc = card.querySelector('.wheel-card-desc');
        const btn = card.querySelector('.wheel-card-btn');
        if (i === index) {
          gsap.to(card, { scale: 1.02, boxShadow: '0 16px 40px rgba(2,6,23,0.08)', duration: 0.35 });
          if (desc) gsap.to(desc, { height: 'auto', opacity: 1, duration: 0.35, ease: 'power1.out' });
          if (btn) gsap.to(btn, { height: 'auto', opacity: 1, duration: 0.35, ease: 'power1.out', delay: 0.05 });
        } else {
          gsap.to(card, { scale: 1, boxShadow: '0 6px 18px rgba(2,6,23,0.04)', duration: 0.35 });
          if (desc) gsap.to(desc, { height: 0, opacity: 0, duration: 0.25, ease: 'power1.out' });
          if (btn) gsap.to(btn, { height: 0, opacity: 0, duration: 0.2, ease: 'power1.out' });
        }
      });
      currentOpen = index;
    };

    // create ScrollTriggers to open the card when it reaches mid viewport
    const triggers = cards.map((card, i) => ScrollTrigger.create({
      trigger: card,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => openCard(i),
      onEnterBack: () => openCard(i),
    }));

    return () => {
      triggers.forEach(t => t.kill());
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="wheel-section">
      <div className="wheel-wrapper grid-layout">

        {/* LEFT sticky panel */}
        <aside className="wheel-left">
          <div className="wheel-badge">
            <img src={STAR} alt="" />
            <span>Core features</span>
          </div>

          <h2>
            Core features that set us apart from the <em>competition</em>
          </h2>

          <p className="wheel-desc">
            Explore our standout features designed to deliver exceptional
            performance and value, distinguishing us from the competition.
          </p>

          <div className="wheel-avatars-row">
            <div className="wheel-avatars">
              <img src={AVT1} alt="Customer" />
              <img src={AVT2} alt="Customer" />
            </div>
            <div className="wheel-avatar-text">
              <strong>They did it with Catalis</strong>
              <span>See how customers are using Catalis.</span>
            </div>
          </div>
        </aside>

        {/* RIGHT grid of cards (properly aligned) */}
        <div className="wheel-right wheel-right-grid">
          {features.map((item, i) => (
            <article
              className="wheel-card card-grid-item"
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
            >
              <div className="wheel-card-icon">{item.icon}</div>
              <div className="wheel-card-body">
                <h4 className="wheel-card-title">{item.title}</h4>
                <p className="wheel-card-desc">{item.desc}</p>
                <a href="/features" className="wheel-card-btn">
                  Learn More
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}