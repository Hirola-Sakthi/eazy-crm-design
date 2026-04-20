import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as LucideIcons from "lucide-react";
import "./FeatureSidebarScroll.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * FeatureSidebarScroll
 * Same GSAP pinned horizontal slide effect as FeatureTabsScroll,
 * but with tabs arranged vertically on the LEFT sidebar instead of top.
 *
 * Props:
 *  - titleHighlight {string}  — Highlighted prefix for the section title
 *  - title          {string}  — Main section title
 *  - description    {string}  — Section subtitle
 *  - features       {Array}   — Array of feature objects:
 *      { title, desc, image, tag, bg, buttonText, onButtonClick, capabilities: [{ title, detail }] }
 */
export default function FeatureSidebarScroll({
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
            const index = Math.round(self.progress * (features.length - 1));
            setActiveIndex(index);
          },
          onToggle: (self) => {
            if (self.isActive) {
              document.body.classList.add("is-fss-active");
            } else {
              document.body.classList.remove("is-fss-active");
            }
          },
        },
      });

      tl.to(".global-fss-track", {
        xPercent: -pinDistance,
        ease: "none",
      });

      return () => {
        document.body.classList.remove("is-fss-active");
      };
    });

    mm.add("(max-width: 1023px)", () => {
      setIsDesktop(false);
    });

    return () => mm.revert();
  }, [features]);

  const handleTabClick = (index) => {
    if (isDesktop) {
      const allTriggers = ScrollTrigger.getAll();
      const myTrigger = allTriggers.find((t) => t.trigger === triggerRef.current);
      if (myTrigger) {
        const start = myTrigger.start;
        const end = myTrigger.end;
        const total = end - start;
        const targetScroll = start + (index / (features.length - 1)) * total;
        window.scrollTo({ top: targetScroll + 2, behavior: "smooth" });
      }
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="global-fss-section" ref={sectionRef}>
      {/* ── Pinned GSAP Trigger Wrapper ── */}
      <div className="global-fss-trigger-wrap" ref={triggerRef}>
        <div className="global-fss-sticky-box">
          <div className="global-fss-container">
            
            {/* ── Section Header (Now inside pinned zone) ── */}
            {(titleHighlight || title || description) && (
              <div className="global-fss-header">
                {(titleHighlight || title) && (
                  <h2 className="global-fss-header-title">
                    {titleHighlight && (
                      <span className="global-fss-header-highlight">
                        {titleHighlight}
                      </span>
                    )}{" "}
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="global-fss-header-desc">{description}</p>
                )}
              </div>
            )}

            <div className="global-fss-layout">

              {/* ── LEFT SIDEBAR Tabs ── */}
              <div className="global-fss-sidebar-wrapper">
                <div className="global-fss-sidebar">
                  {features.map((item, index) => {
                    const Icon = LucideIcons[item.iconName] || LucideIcons.Zap;
                    return (
                      <button
                        key={index}
                        onClick={() => handleTabClick(index)}
                        className={`global-fss-tab-btn ${activeIndex === index ? "active" : ""}`}
                      >
                        {activeIndex === index && (
                          <motion.div
                            layoutId="activeSidebarHighlight"
                            className="global-fss-tab-highlight"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        <span className="global-fss-tab-icon">
                          <Icon size={16} strokeWidth={2.5} />
                        </span>
                        <span className="global-fss-tab-label">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── RIGHT: Viewport Window + Sliding Track ── */}
              <div className="global-fss-view-window">
                <motion.div
                  className="global-fss-track"
                  animate={!isDesktop ? { x: `-${(activeIndex * 100) / features.length}%` } : {}}
                  transition={{ type: "spring", stiffness: 100, damping: 20, bounce: 0 }}
                >
                  {features.map((item, index) => (
                    <div key={index} className="global-fss-slide">
                      <div className={`global-fss-content-card ${item.bg || ""}`}>

                        <div className="global-fss-col-img">
                          <div className="global-fss-img-wrap">
                            <img
                              src={item.image || item.imgSrc}
                              alt={item.title}
                              className="global-fss-img"
                            />
                          </div>
                        </div>

                        <div className="global-fss-col-text">
                          {item.tag && (
                            <span className="global-fss-tag">{item.tag}</span>
                          )}

                          <h3 className="global-fss-row-title">{item.title}</h3>
                          <p className="global-fss-row-desc">{item.desc || item.description}</p>

                          {item.capabilities && (
                            <div className="global-fss-capabilities">
                              {item.capabilities.map((cap, ci) => (
                                <div key={ci} className="global-fss-cap-item">
                                  <div className="global-fss-cap-dot" />
                                  <div className="global-fss-cap-body">
                                    <strong>{cap.title}</strong>: {cap.detail}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="global-fss-btn"
                            onClick={item.onButtonClick}
                          >
                            {item.buttonText || "Get Started"}{" "}
                            <span className="global-fss-btn-arrow">→</span>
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
      </div>
    </section>
  );
}
