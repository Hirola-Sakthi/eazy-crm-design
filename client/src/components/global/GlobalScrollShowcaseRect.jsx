import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { InteractiveHoverButton } from "./InteractiveHoverButton";
import * as LucideIcons from 'lucide-react';
import { cn } from "@/lib/utils";
import "./GlobalScrollShowcaseRect.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * GlobalScrollShowcaseRect
 * Responsive full-screen GSAP pinned scroll feature showcase.
 * Simplified rectangular/square visual variant without orbital thumbnails.
 */
const GlobalScrollShowcaseRect = ({
  brandName = "Eazy CRM",
  sections = [],
  className = ""
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sectionsEl = gsap.utils.toArray(".global-showcase-rect-section");
      if (sectionsEl.length < 2) return;

      // Hide all sections except first
      sectionsEl.forEach((elem, i) => {
        if (i > 0) {
          gsap.set(elem, { autoAlpha: 0 });
          gsap.set(elem.querySelector(".global-showcase-rect-left"), { y: 50, opacity: 0 });
          gsap.set(elem.querySelector(".global-showcase-rect-right"), { opacity: 0, scale: 1.02 });
        } else {
          gsap.set(elem, { autoAlpha: 1 });
          gsap.set(elem.querySelector(".global-showcase-rect-left"), { y: 0, opacity: 1 });
          gsap.set(elem.querySelector(".global-showcase-rect-right"), { opacity: 1, scale: 1 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${sectionsEl.length * 120}%`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          snap: {
            snapTo: 1 / (sectionsEl.length - 1),
            duration: { min: 0.3, max: 0.6 },
            delay: 0.05,
            ease: "power2.inOut"
          },
          onToggle: (self) => {
            const headers = document.querySelectorAll('header, .header, #header, .uc-header');
            headers.forEach(header => {
              if (self.isActive) {
                gsap.to(header, { yPercent: -105, opacity: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
              } else {
                gsap.to(header, { yPercent: 0, opacity: 1, duration: 0.3, ease: "power2.out", overwrite: "auto" });
              }
            });
          }
        }
      });

      sectionsEl.forEach((section, index) => {
        if (index === 0) return;

        const prevSection = sectionsEl[index - 1];
        const label = `s${index}`;
        tl.addLabel(label);

        // ── PHASE 1: Outgoing fades OUT
        tl.to(prevSection.querySelector(".global-showcase-rect-left"), {
          opacity: 0, y: -30, duration: 0.5, ease: "power2.in"
        }, label);
        tl.to(prevSection.querySelector(".global-showcase-rect-right"), {
          opacity: 0, scale: 0.98, duration: 0.5, ease: "power2.in"
        }, label);
        
        tl.set(prevSection, { autoAlpha: 0 }, `${label}+=0.5`);

        // ── PHASE 2: Incoming fades IN
        tl.set(section, { autoAlpha: 1 }, `${label}+=0.5`);
        tl.fromTo(section.querySelector(".global-showcase-rect-left"),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          `${label}+=0.5`
        );
        tl.fromTo(section.querySelector(".global-showcase-rect-right"),
          { opacity: 0, scale: 1.02 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
          `${label}+=0.5`
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [sections]);

  if (!sections || sections.length === 0) return null;

  return (
    <div className={cn("global-showcase-rect-container", className)} ref={containerRef}>
      {sections.map((item, index) => (
        <div className="global-showcase-rect-section" key={index}>
          
          <div className="global-showcase-rect-left">
            <h1 className="global-showcase-rect-title">
              {item.title}{" "}
              {item.highlight && (
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {item.highlight}
                </span>
              )}
            </h1>

            {item.badgeText && (
              <p className="global-showcase-rect-badge">{item.badgeText}</p>
            )}

            <p className="global-showcase-rect-description">
              {item.description}
            </p>

            <div className="global-showcase-rect-actions">
              {item.primaryActionText && (
                <InteractiveHoverButton 
                  Icon={LucideIcons[item.primaryActionIcon] || LucideIcons.ArrowRight}
                  onClick={item.onPrimaryClick}
                >
                  {item.primaryActionText}
                </InteractiveHoverButton>
              )}
              {item.secondaryActionText && (
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="global-showcase-rect-btn"
                  onClick={item.onSecondaryClick}
                >
                  {item.secondaryActionText}{" "}
                  <span className="global-showcase-rect-btn-arrow">→</span>
                </motion.button>
              )}
            </div>
          </div>

          <div className="global-showcase-rect-right">
            <div className="global-showcase-rect-visual">
              {item.mainImage && (
                <img
                  src={item.mainImage}
                  alt={item.title}
                  className="global-showcase-rect-main-image"
                />
              )}
              {/* Optional dynamic gradient glow behind the rect */}
              <div className="global-showcase-rect-glow" />
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default GlobalScrollShowcaseRect;
