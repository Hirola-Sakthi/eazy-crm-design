 /**
 * FeatureSlider — Global Reusable Component
 *
 * Props:
 * ──────────────────────────────────────────────────────────────────
 * features         {Array}    Required. Array of feature objects (see shape below)
 * title            {string}   Section heading text
 * titleHighlight   {string}   Word/phrase inside title to wrap in highlight pill
 * description      {string}   Sub-heading beneath the title
 * ctaLabel         {string}   Default button label. Default: "Learn More →"
 * onCtaClick       {func}     (feature, index) => void. Called on CTA click
 * accentColor      {string}   CSS color for tabs, dots, tags, button. Default: "#1338be"
 * showHeader       {boolean}  Show/hide the top title+description block. Default: true
 * className        {string}   Extra class on the root <section>
 *
 * layout           {string}   Controls image visibility and position per slide.
 *   "all-left"      → image shown, image on the LEFT  (default)
 *   "all-right"     → image shown, image on the RIGHT
 *   "content-only"  → image hidden, text takes full width
 *   "alternate"     → even slides: image left | odd slides: image right
 *
 * Feature object shape:
 * ──────────────────────────────────────────────────────────────────
 * {
 *   title       : string               — Tab label + card heading
 *   tag         : string               — Small badge above heading
 *   image       : string               — Image src (optional)
 *   desc        : string               — Body paragraph
 *   capabilities: [{ title, detail }]  — Bullet points (optional)
 *   ctaLabel    : string               — Per-feature CTA override (optional)
 * }
 */

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────
// Layout resolver — single source of truth for all layout logic
// Returns { showImage, imageOnLeft } for every slide index
// ─────────────────────────────────────────────────────────────────
function resolveLayout(layout, slideIndex) {
  switch (layout) {
    case "all-right":
      return { showImage: true,  imageOnLeft: false };

    case "content-only":
      return { showImage: false, imageOnLeft: false };

    case "alternate":
      // even index (0,2,4…) → left   |   odd index (1,3,5…) → right
      return { showImage: true,  imageOnLeft: slideIndex % 2 === 0 };

    case "all-left":
    default:
      return { showImage: true,  imageOnLeft: true };
  }
}

// ─────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────
export default function EmeetSlide1({
  features    = [],
  title,
  titleHighlight,
  description,
  ctaLabel    = "Learn More →",
  onCtaClick,
  layout      = "all-left",
  accentColor = "#1338be",
  showHeader  = true,
  className   = "",
}) {
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop,   setIsDesktop]   = useState(true);

  const cssVars = {
    "--feature-slides-1-accent":       accentColor,
    "--feature-slides-1-accent-light": accentColor + "14",
  };

  useEffect(() => {
    if (!features.length) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      setIsDesktop(true);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${features.length * 100}%`,
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (features.length - 1));
            setActiveIndex(index);
          },
        },
      });

      tl.to(".feature-slides-1-track", {
        xPercent: -(features.length - 1) * 100,
        ease: "none",
      });
    });

    mm.add("(max-width: 1023px)", () => {
      setIsDesktop(false);
    });

    return () => mm.revert();
  }, [features.length]);

  const handleTabClick = (index) => {
    if (isDesktop) {
      const myTrigger = ScrollTrigger.getAll().find(
        (t) => t.trigger === triggerRef.current
      );
      if (myTrigger) {
        const targetScroll =
          myTrigger.start +
          (index / (features.length - 1)) * (myTrigger.end - myTrigger.start);
        window.scrollTo({ top: targetScroll + 2, behavior: "smooth" });
      }
    } else {
      setActiveIndex(index);
    }
  };

  const renderTitle = () => {
    if (!title) return null;
    if (!titleHighlight || !title.includes(titleHighlight)) {
      return <h2 className="feature-slides-1-header-title">{title}</h2>;
    }
    const [before, after] = title.split(titleHighlight);
    return (
      <h2 className="feature-slides-1-header-title">
        {before}
        <span className="feature-slides-1-highlight">{titleHighlight}</span>
        {after}
      </h2>
    );
  };

  if (!features.length) return null;

  return (
    <section className={`feature-slides-1-section ${className}`} style={cssVars}>

      {/* ── Header ─────────────────────────────────────────────── */}
      {showHeader && (title || description) && (
        <div className="feature-slides-1-header-container">
          <div className="feature-slides-1-container">
            <div className="feature-slides-1-header">
              {renderTitle()}
              {description && <p className="feature-slides-1-header-desc">{description}</p>}
            </div>
          </div>
        </div>
      )}

      {/* ── Pinned scroll area ──────────────────────────────────── */}
      <div className="feature-slides-1-trigger-wrap" ref={triggerRef}>
        <div className="feature-slides-1-sticky-box">
          <div className="feature-slides-1-container">

            {/* Tabs */}
            <div className="feature-slides-1-tabs-wrapper">
              <div className="feature-slides-1-tabs">
                {features.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleTabClick(index)}
                    className={`feature-slides-1-tab-btn ${activeIndex === index ? "active" : ""}`}
                  >
                    {activeIndex === index && (
                      <motion.div
                        layoutId="fsActiveTab"
                        className="feature-slides-1-tab-highlight"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="feature-slides-1-tab-label">{item.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slides */}
            <div className="feature-slides-1-view-window">
              <motion.div
                className="feature-slides-1-track"
                animate={!isDesktop ? { x: `-${activeIndex * 100}%` } : {}}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                {features.map((item, index) => {
                  // ── Derive layout for this specific slide ──────
                  const { showImage, imageOnLeft } = resolveLayout(layout, index);

                  // CSS modifier class for the card
                  const cardMod = !showImage
                    ? "no-image"
                    : imageOnLeft
                    ? "img-left"
                    : "img-right";

                  return (
                    <div key={index} className="feature-slides-1-slide">
                      <div className={`feature-slides-1-content-card ${cardMod}`}>

                        {/* Image column — only rendered when showImage is true */}
                        {showImage && (
                          <div className="feature-slides-1-col-img">
                            <div className="feature-slides-1-img-wrap">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="feature-slides-1-real-img"
                                />
                              ) : (
                                <span className="feature-slides-1-placeholder">{item.title}</span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Text column */}
                        <div className="feature-slides-1-col-text">
                          {item.tag && <span className="feature-slides-1-tag">{item.tag}</span>}
                          <h3 className="feature-slides-1-row-title">{item.title}</h3>
                          <p className="feature-slides-1-row-desc">{item.desc}</p>

                          {item.capabilities?.length > 0 && (
                            <div className="feature-slides-1-capabilities">
                              {item.capabilities.map((cap, ci) => (
                                <div key={ci} className="feature-slides-1-cap-item">
                                  <div className="feature-slides-1-cap-dot" />
                                  <div className="feature-slides-1-cap-body">
                                    <strong>{cap.title}</strong>: {cap.detail}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <button
                            className="feature-slides-1-btn"
                            onClick={() => onCtaClick?.(item, index)}
                          >
                            {item.ctaLabel || ctaLabel}
                          </button>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}