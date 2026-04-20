import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FeatureTabsScroll.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * FeatureTabsScroll
 * A premium scroll-triggered horizontal feature showcase.
 * As the user scrolls vertically, the content slides horizontally.
 * Includes a sticky tab bar that stays in sync with the current slide.
 *
 * Props:
 *  - titleHighlight {string}  — Highlighted prefix for the section title
 *  - title          {string}  — Main section title
 *  - description    {string}  — Section subtitle
 *  - features       {Array}   — Array of feature objects:
 *      { title, desc, image, tag, bg, buttonText, onButtonClick, capabilities: [{ title, detail }] }
 */
export default function FeatureTabsScroll({
  titleHighlight,
  title,
  description,
  features = [],
}) {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  if (!features || features.length === 0) return null;

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      setIsDesktop(true);
      const pinDistance = (features.length - 1) * 100;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${features.length * 100}%`,
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const progress = self.progress;
            const index = Math.round(progress * (features.length - 1));
            setActiveIndex(index);
          },
          onToggle: (self) => {
            if (self.isActive) {
              document.body.classList.add("is-fts-active");
            } else {
              document.body.classList.remove("is-fts-active");
            }
          },
        },
      });

      tl.to(".global-fts-track", {
        xPercent: -pinDistance,
        ease: "none",
      });

      return () => {
        document.body.classList.remove("is-fts-active");
      };
    });

    mm.add("(max-width: 1023px)", () => {
      setIsDesktop(false);
      // Ensure index is reset or handled on mobile entry
    });

    return () => mm.revert();
  }, [features]);

  // Handle manual tab clicks
  const handleTabClick = (index) => {
    if (isDesktop) {
      const allTriggers = ScrollTrigger.getAll();
      const myTrigger = allTriggers.find((t) => t.trigger === triggerRef.current);

      if (myTrigger) {
        const start = myTrigger.start;
        const end = myTrigger.end;
        const total = end - start;
        const targetScroll = start + (index / (features.length - 1)) * total;

        window.scrollTo({
          top: targetScroll + 2,
          behavior: "smooth",
        });
      }
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="global-fts-section" ref={sectionRef}>
      {/* ── Section Header (Outside of Sticky Pinning Wrapper) ── */}
      {(titleHighlight || title || description) && (
        <div className="global-fts-header-container">
          <div className="global-fts-container">
            <div className="global-fts-header">
              {(titleHighlight || title) && (
                <h2 className="global-fts-header-title">
                  {titleHighlight && (
                    <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                      {titleHighlight}
                    </span>
                  )}{" "}
                  {title}
                </h2>
              )}
              {description && (
                <p className="global-fts-header-desc">{description}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="global-fts-trigger-wrap" ref={triggerRef}>
        <div className="global-fts-sticky-box">
          <div className="global-fts-container">
            {/* ── Tab Switcher (Sticks with pinned box) ── */}
            <div className="global-fts-tabs-wrapper">
              <div className="global-fts-tabs">
                {features.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleTabClick(index)}
                    className={`global-fts-tab-btn ${activeIndex === index ? "active" : ""}`}
                  >
                    {activeIndex === index && (
                      <motion.div
                        layoutId="activeTabScrollHighlight"
                        className="global-fts-tab-highlight"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="global-fts-tab-label">{item.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Viewport Window (clips the sliding track) ── */}
            <div className="global-fts-view-window">
              <motion.div
                className="global-fts-track"
                animate={!isDesktop ? { x: `-${activeIndex * 100}%` } : {}}
                transition={{ type: "spring", stiffness: 100, damping: 20, bounce: 0 }}
              >
                {features.map((item, index) => (
                  <div key={index} className="global-fts-slide">
                    <div className={`global-fts-content-card ${item.bg || ""}`}>
                      
                      <div className="global-fts-col-img">
                        <div className="global-fts-img-wrap">
                          <img
                            src={item.image || item.imgSrc}
                            alt={item.title}
                            className="global-fts-img"
                          />
                        </div>
                      </div>

                      <div className="global-fts-col-text">
                        {item.tag && (
                          <span className="global-fts-tag">
                            {item.tag}
                          </span>
                        )}
                        
                        <h3 className="global-fts-row-title">
                          {item.title}
                        </h3>
                        
                        <p className="global-fts-row-desc">
                          {item.desc || item.description}
                        </p>

                        {item.capabilities && (
                          <div className="global-fts-capabilities">
                            {item.capabilities.map((cap, ci) => (
                              <div key={ci} className="global-fts-cap-item">
                                <div className="global-fts-cap-dot" />
                                <div className="global-fts-cap-body">
                                  <strong>{cap.title}</strong>: {cap.detail}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="global-fts-btn"
                          onClick={item.onButtonClick}
                        >
                          {item.buttonText || "Get Started"}{" "}
                          <span className="global-fts-btn-arrow">→</span>
                        </motion.button>
                      </div>

                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
