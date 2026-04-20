 import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

/**
 * ZunoSlideFeatureAi1
 *
 * HOW NAVBAR LINKS SHOULD POINT TO A SPECIFIC SLIDE:
 *
 *   // Give this section an id, e.g. id="features"
 *   // In your navbar, use a hash link with a data-slide query:
 *
 *   <a href="#features" data-slide="0">Feature 1</a>
 *   <a href="#features" data-slide="1">Feature 2</a>
 *   <a href="#features" data-slide="2">Feature 3</a>
 *
 *   The component listens for clicks on ANY element with [data-slide]
 *   that also points to this section's id, and jumps to that slide.
 *
 * Props:
 *   id            — string, required for navbar targeting (e.g. "features")
 *   titleHighlight, title, description
 *   features[]
 */
export default function ZunoSlideFeatureAi1({
  id,
  titleHighlight,
  title,
  description,
  features = [],
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const suppressScroll = useRef(false);

  // ── Scroll window to position that shows a specific slide ─────────────────
  const scrollToSlide = useCallback(
    (index) => {
      const section = sectionRef.current;
      if (!section) return;

      const clamped = Math.max(0, Math.min(index, features.length - 1));

      // Update tab instantly — don't wait for scroll event
    //   setActiveIndex(clamped);

      const scrollable = section.offsetHeight - window.innerHeight;
      const target =
        features.length <= 1
          ? section.offsetTop
          : section.offsetTop + (clamped / (features.length - 1)) * scrollable;

    //   suppressScroll.current = true;
      window.scrollTo({ top: target, behavior: "smooth" });

      // Re-enable scroll-driven updates after animation
    //   setTimeout(() => {
    //     suppressScroll.current = false;
    //   }, 800);
    },
    [features.length]
  );

  // ── Listen for navbar [data-slide] clicks ─────────────────────────────────
  useEffect(() => {
    if (!id) return;

    const handleNavClick = (e) => {
      // Walk up DOM to find the clicked anchor/button
      const el = e.target.closest(`[data-slide][href="#${id}"], [data-slide][data-target="${id}"]`);
      if (!el) return;

      e.preventDefault();
      const slideIndex = parseInt(el.getAttribute("data-slide"), 10);
      if (!isNaN(slideIndex)) {
        scrollToSlide(slideIndex);
      }
    };

    document.addEventListener("click", handleNavClick);
    return () => document.removeEventListener("click", handleNavClick);
  }, [id, scrollToSlide]);

  // ── Also handle hash on page load / direct URL ────────────────────────────
  useEffect(() => {
    if (!id) return;
    const hash = window.location.hash; // e.g. "#features?slide=2"
    if (!hash.startsWith(`#${id}`)) return;

    const match = hash.match(/slide=(\d+)/);
    if (match) {
      const index = parseInt(match[1], 10);
      // Delay so layout is ready
      setTimeout(() => scrollToSlide(index), 100);
    }
  }, [id, scrollToSlide]);

  // ── Update active tab on manual scroll ────────────────────────────────────
  const updateFromScroll = useCallback(() => {
    if (suppressScroll.current) return;

    const section = sectionRef.current;
    if (!section || features.length === 0) return;

    const rect = section.getBoundingClientRect();
    const scrolledIn = -rect.top;
    const scrollable = rect.height - window.innerHeight;

    if (scrollable <= 0) return;
    if (scrolledIn <= 0) { setActiveIndex(0); return; }
    if (scrolledIn >= scrollable) { setActiveIndex(features.length - 1); return; }

    const progress = scrolledIn / scrollable;
    setActiveIndex(Math.min(
      Math.round(progress * (features.length - 1)),
      features.length - 1
    ));
  }, [features]);

  useEffect(() => {
    if (!features || features.length === 0) return;
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateFromScroll);
  }, [features, updateFromScroll]);

  if (!features || features.length === 0) return null;

  return (
    <section className="zsf1-section" id={id}>
      {(titleHighlight || title || description) && (
        <div className="zsf1-header-container">
          <div className="zsf1-header">
            {(titleHighlight || title) && (
              <h2 className="zsf1-header-title">
                {titleHighlight && (
                  <span className="zsf1-header-highlight">{titleHighlight}</span>
                )}{" "}
                {title}
              </h2>
            )}
            {description && <p className="zsf1-header-desc">{description}</p>}
          </div>
        </div>
      )}

      <div
        className="zsf1-scroll-container"
        ref={sectionRef}
        style={{ height: `${features.length * 100}vh` }}
      >
        <div className="zsf1-sticky-frame">
          <div className="zsf1-inner">

            {/* Tabs */}
            <div className="zsf1-tabs-wrapper">
              <div className="zsf1-tabs">
                {features.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToSlide(index)}
                    className={`zsf1-tab-btn${activeIndex === index ? " active" : ""}`}
                  >
                    {activeIndex === index && (
                      <motion.div
                        layoutId="zsf1ActiveTab"
                        className="zsf1-tab-highlight"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="zsf1-tab-label">{item.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slide viewport */}
            <div className="zsf1-view-window">
              <div
                className="zsf1-track"
                style={{
                  transform: `translateX(-${activeIndex * 100}%)`,
                  transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {features.map((item, index) => (
                  <div key={index} className="zsf1-slide">
                    <div className="zsf1-content-card">

                      <div className="zsf1-col-img">
                        <div className="zsf1-img-wrap">
                          <img
                            src={item.image || item.imgSrc}
                            alt={item.title}
                            className="zsf1-img"
                          />
                        </div>
                      </div>

                      <div className="zsf1-col-text">
                        {item.tag && <span className="zsf1-tag">{item.tag}</span>}
                        <h3 className="zsf1-row-title">{item.title}</h3>
                        <p className="zsf1-row-desc">{item.desc || item.description}</p>

                        {item.capabilities && (
                          <div className="zsf1-capabilities">
                            {item.capabilities.map((cap, ci) => (
                              <div key={ci} className="zsf1-cap-item">
                                <div className="zsf1-cap-dot" />
                                <div className="zsf1-cap-body">
                                  <strong>{cap.title}</strong>: {cap.detail}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="zsf1-btn"
                          onClick={item.onButtonClick}
                        >
                          {item.buttonText || "Get Started"}{" "}
                          <span className="zsf1-btn-arrow">→</span>
                        </motion.button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}