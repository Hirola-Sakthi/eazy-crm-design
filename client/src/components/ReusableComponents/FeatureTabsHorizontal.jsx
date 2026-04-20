import React, { useState } from "react";
import { motion } from "framer-motion";
import "../ReusableComponentsCss/FeatureTabsHorizontal.css";

/**
 * FeatureTabsHorizontal
 * A premium tabbed interface where content slides horizontally.
 * Matches Eazy-CRM's "Golden" design system.
 *
 * Props:
 *  - titleHighlight {string}  — Highlighted prefix for the section title
 *  - title          {string}  — Main section title
 *  - description    {string}  — Section subtitle
 *  - features       {Array}   — Array of feature objects:
 *      { title, desc, image, tag, bg, buttonText, onButtonClick, capabilities: [{ title, detail }] }
 *  - animateOnce    {boolean} — Default false (re-animate on every scroll)
 */
export default function FeatureTabsHorizontal({
  titleHighlight,
  title,
  description,
  features = [],
  animateOnce = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!features || features.length === 0) return null;

  return (
    <section className="global-fth-section">
      <div className="global-fth-container">
        {/* ── Section Header ── */}
        {(titleHighlight || title || description) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: animateOnce, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="global-fth-header"
          >
            {(titleHighlight || title) && (
              <h2 className="global-fth-header-title">
                {titleHighlight && (
                  <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                    {titleHighlight}
                  </span>
                )}{" "}
                {title}
              </h2>
            )}
            {description && (
              <p className="global-fth-header-desc">{description}</p>
            )}
          </motion.div>
        )}

        {/* ── Tab Switcher ── */}
        <div className="global-fth-tabs-wrapper">
          <div className="global-fth-tabs">
            {features.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`global-fth-tab-btn ${activeIndex === index ? "active" : ""}`}
              >
                {activeIndex === index && (
                  <motion.div
                    layoutId="activeTabHorizontalHighlight"
                    className="global-fth-tab-highlight"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="global-fth-tab-label">{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Content Area (Sliding Track) ── */}
        <div className="global-fth-view-window">
          <motion.div
            className="global-fth-track"
            animate={{ x: `-${activeIndex * 100}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20, bounce: 0 }}
          >
            {features.map((item, index) => (
              <div key={index} className="global-fth-slide">
                <div className={`global-fth-content-card ${item.bg || ""}`}>
                  {/* Media column */}
                  <div className="global-fth-col-img">
                    <div className="global-fth-img-wrap">
                      <img
                        src={item.image || item.imgSrc}
                        alt={item.title}
                        className="global-fth-img"
                      />
                    </div>
                  </div>

                  {/* Text column */}
                  <div className="global-fth-col-text">
                    {item.tag && (
                      <span className="global-fth-tag">
                        {item.tag}
                      </span>
                    )}
                    
                    <h3 className="global-fth-row-title">
                      {item.title}
                    </h3>
                    
                    <p className="global-fth-row-desc">
                      {item.desc || item.description}
                    </p>

                    {item.capabilities && (
                      <div className="global-fth-capabilities">
                        {item.capabilities.map((cap, ci) => (
                          <div key={ci} className="global-fth-cap-item">
                            <div className="global-fth-cap-dot" />
                            <div className="global-fth-cap-body">
                              <strong>{cap.title}</strong>: {cap.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="global-fth-btn"
                      onClick={item.onButtonClick}
                    >
                      {item.buttonText || "Learn More"}{" "}
                      <span className="global-fth-btn-arrow">→</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
