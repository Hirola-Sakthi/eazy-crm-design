import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as LucideIcons from "lucide-react";
import "./FeatureSidebarScrollV.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * FeatureSidebarScrollV
 * Same sidebar-on-left design as FeatureSidebarScroll,
 * but slides transition VERTICALLY (yPercent) instead of horizontally.
 * The left sidebar stays sticky and tracks the active slide via scroll progress.
 *
 * Props:
 *  - titleHighlight {string}  — Highlighted prefix for the section title
 *  - title          {string}  — Main section title
 *  - description    {string}  — Section subtitle
 *  - features       {Array}   — Array of feature objects:
 *      { title, desc, image, iconName, tag, bg, buttonText, onButtonClick, capabilities: [{ title, detail }] }
 */
export default function FeatureSidebarScrollV({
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
              document.body.classList.add("is-fssv-active");
            } else {
              document.body.classList.remove("is-fssv-active");
            }
          },
        },
      });

      // ── KEY DIFFERENCE: slides move vertically (yPercent) not horizontally ──
      tl.to(".global-fssv-track", {
        yPercent: -pinDistance,
        ease: "none",
      });

      return () => {
        document.body.classList.remove("is-fssv-active");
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
    <section className="global-fssv-section" ref={sectionRef}>
      {/* ── Pinned GSAP Trigger Wrapper ── */}
      <div className="global-fssv-trigger-wrap" ref={triggerRef}>
        <div className="global-fssv-sticky-box">
          <div className="global-fssv-container">

            {/* ── Section Header (Now inside pinned zone) ── */}
            {(titleHighlight || title || description) && (
              <div className="global-fssv-header">
                {(titleHighlight || title) && (
                  <h2 className="global-fssv-header-title">
                    {titleHighlight && (
                      <span className="global-fssv-header-highlight">
                        {titleHighlight}
                      </span>
                    )}{" "}
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="global-fssv-header-desc">{description}</p>
                )}
              </div>
            )}

            <div className="global-fssv-layout">

              {/* ── LEFT SIDEBAR Tabs ── */}
              <div className="global-fssv-sidebar-wrapper">
                <div className="global-fssv-sidebar">
                  {features.map((item, index) => {
                    const Icon = LucideIcons[item.iconName] || LucideIcons.Zap;
                    return (
                      <button
                        key={index}
                        onClick={() => handleTabClick(index)}
                        className={`global-fssv-tab-btn ${activeIndex === index ? "active" : ""}`}
                      >
                        {activeIndex === index && (
                          <motion.div
                            layoutId="activeSidebarVHighlight"
                            className="global-fssv-tab-highlight"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        <span className="global-fssv-tab-icon">
                          <Icon size={16} strokeWidth={2.5} />
                        </span>
                        <span className="global-fssv-tab-label">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── RIGHT: Viewport Window + Vertically Sliding Track ── */}
                <div className="global-fssv-view-window">
                  <div className="global-fssv-track-wrapper">
                    {features.map((item, index) => (
                      <motion.div
                        key={index}
                        className="global-fssv-slide"
                        initial={false}
                        animate={!isDesktop ? { 
                          y: `${(index - activeIndex) * 100}%`,
                          opacity: activeIndex === index ? 1 : 0,
                          visibility: Math.abs(index - activeIndex) <= 1 ? "visible" : "hidden"
                        } : {}}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                      >
                        <div className={`global-fssv-content-card ${item.bg || ""}`}>
                          {/* Slide Content Remains the same */}

                        <div className="global-fssv-col-img">
                          <div className="global-fssv-img-wrap">
                            <img
                              src={item.image || item.imgSrc}
                              alt={item.title}
                              className="global-fssv-img"
                            />
                          </div>
                        </div>

                        <div className="global-fssv-col-text">
                          {item.tag && (
                            <span className="global-fssv-tag">{item.tag}</span>
                          )}
                          <h3 className="global-fssv-row-title">{item.title}</h3>
                          <p className="global-fssv-row-desc">{item.desc || item.description}</p>

                          {item.capabilities && (
                            <div className="global-fssv-capabilities">
                              {item.capabilities.map((cap, ci) => (
                                <div key={ci} className="global-fssv-cap-item">
                                  <div className="global-fssv-cap-dot" />
                                  <div className="global-fssv-cap-body">
                                    <strong>{cap.title}</strong>: {cap.detail}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="global-fssv-btn"
                            onClick={item.onButtonClick}
                          >
                            {item.buttonText || "Get Started"}{" "}
                            <span className="global-fssv-btn-arrow">→</span>
                          </motion.button>
                        </div>

                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
