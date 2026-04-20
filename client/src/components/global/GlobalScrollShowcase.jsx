import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InteractiveHoverButton } from "./InteractiveHoverButton";
import * as LucideIcons from 'lucide-react';
import { cn } from "@/lib/utils";
import "./GlobalScrollShowcase.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * GlobalScrollShowcase
 * Responsive full-screen GSAP pinned scroll feature showcase.
 * Reusable layout supporting main feature images, orbital thumbnails, and smooth sequential pinning.
 */
const GlobalScrollShowcase = ({
  brandName = "Eazy CRM",
  sections = [],
  className = ""
}) => {
  const containerRef = useRef(null);

  // Helper to resolve icon components from strings
  const IconPlaceholder = ({ name, ...props }) => {
    if (!name) return null;
    const Component = LucideIcons[name] || LucideIcons.Zap;
    return <Component {...props} />;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sectionsEl = gsap.utils.toArray(".global-showcase-section");
      if (sectionsEl.length < 2) return;

      // Hide all sections except first
      sectionsEl.forEach((elem, i) => {
        if (i > 0) {
          gsap.set(elem, { autoAlpha: 0 });
          gsap.set(elem.querySelector(".global-showcase-left"), { y: 50, opacity: 0 });
          gsap.set(elem.querySelector(".global-showcase-right"), { opacity: 0, scale: 1.05 });
        } else {
          gsap.set(elem, { autoAlpha: 1 });
          gsap.set(elem.querySelector(".global-showcase-left"), { y: 0, opacity: 1 });
          gsap.set(elem.querySelector(".global-showcase-right"), { opacity: 1, scale: 1 });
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
            ease: "power1.inOut"
          },
          onToggle: (self) => {
            const headers = document.querySelectorAll('header, .header, #header');
            headers.forEach(header => {
              if (self.isActive) {
                gsap.to(header, { yPercent: -100, opacity: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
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

        // ── PHASE 1: Outgoing fades OUT completely (0 → 0.5 of this segment)
        tl.to(prevSection.querySelector(".global-showcase-left"), {
          opacity: 0, y: -30, duration: 0.5, ease: "power2.in"
        }, label);
        tl.to(prevSection.querySelector(".global-showcase-right"), {
          opacity: 0, scale: 0.96, duration: 0.5, ease: "power2.in"
        }, label);
        // Hard hide outgoing section exactly after phase 1
        tl.set(prevSection, { autoAlpha: 0 }, `${label}+=0.5`);

        // ── PHASE 2: Incoming fades IN (starts at 0.5 of this segment)
        // Make incoming visible but elements still at initial state
        tl.set(section, { autoAlpha: 1 }, `${label}+=0.5`);
        tl.fromTo(section.querySelector(".global-showcase-left"),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          `${label}+=0.5`
        );
        tl.fromTo(section.querySelector(".global-showcase-right"),
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
          `${label}+=0.5`
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [sections]);

  // If no sections return early to avoid crash
  if (!sections || sections.length === 0) return null;

  return (
    <div className={cn("global-showcase-container", className)} ref={containerRef}>
      


      {sections.map((item, index) => (
        <div className="global-showcase-section" key={index}>
          
          {/* LEFT CONTENT */}
          <div className="global-showcase-left">
            <h1 className="global-showcase-title">
              {item.title}{" "}
              {item.highlight && (
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {item.highlight}
                </span>
              )}
            </h1>

            {item.badgeText && (
              <p className="global-showcase-price">{item.badgeText}</p>
            )}

            <p className="global-showcase-description">
              {item.description}
            </p>

            <div className="global-showcase-actions">
              {item.primaryActionText && (
                <InteractiveHoverButton 
                  Icon={LucideIcons[item.primaryActionIcon] || LucideIcons.ArrowRight}
                  onClick={item.onPrimaryClick}
                >
                  {item.primaryActionText}
                </InteractiveHoverButton>
              )}
              {item.secondaryActionText && (
                <button 
                  className="global-showcase-btn-secondary"
                  onClick={item.onSecondaryClick}
                >
                  {item.secondaryActionText}
                </button>
              )}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="global-showcase-right">
            <div className="global-showcase-visual">
              {item.mainImage && (
                <img
                  src={item.mainImage}
                  alt={item.title}
                  className="global-showcase-main-image"
                />
              )}

              {/* Orbit thumbnails (max 4 supported naturally by CSS) */}
              <div className="global-showcase-orbit">
                {item.thumbnails?.map((thumb, i) => (
                  <img
                    key={i}
                    src={thumb}
                    alt={`orbital-${i}`}
                    className={`global-showcase-thumb global-showcase-thumb-${i}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default GlobalScrollShowcase;
