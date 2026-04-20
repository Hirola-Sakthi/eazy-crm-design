 import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * VerticalFeatureSlide — Global Horizontal Scroll Feature Component
 *
 * Props:
 *  - slides         {Array}   - REQUIRED. Array of slide objects (see shape below)
 *  - headerTitle    {node}    - REQUIRED. JSX for the header panel title
 *  - headerDesc     {string}  - REQUIRED. Header panel paragraph text
 *  - layout         {string}  - Image/content arrangement per card:
 *                                 "image-left"    → image left, content right (default)
 *                                 "image-right"   → image right, content left
 *                                 "alternate"     → odd=image-left, even=image-right
 *                                 "image-top"     → image above content (stacked)
 *                                 "image-bottom"  → image below content (stacked)
 *                                 "content-only"  → no image shown
 *                                 "image-only"    → full-bleed image with content overlay
 *  - btnText        {string}  - CTA button label (default: "Learn More")
 *  - btnHref        {string}  - CTA button href (default: "#")
 *  - showStep       {boolean} - Show step number badge (default: true)
 *  - showBtn        {boolean} - Show CTA button (default: true)
 *  - showDesc       {boolean} - Show bullet desc list (default: true)
 *
 * Slide shape:
 *  {
 *    title       : string,
 *    description : string,           // optional paragraph
 *    desc        : string[],         // bullet lines, split on " — "
 *    img         : string,           // image URL
 *  }
 */

const LAYOUT_GRID = {
  "image-left":    "twm-inner twm-inner--image-left",
  "image-right":   "twm-inner twm-inner--image-right",
  "image-top":     "twm-inner twm-inner--image-top",
  "image-bottom":  "twm-inner twm-inner--image-bottom",
  "content-only":  "twm-inner twm-inner--content-only",
  "image-only":    "twm-inner twm-inner--image-only",
};

function getLayoutClass(layout, index) {
  if (layout === "alternate") {
    return index % 2 === 0
      ? LAYOUT_GRID["image-left"]
      : LAYOUT_GRID["image-right"];
  }
  return LAYOUT_GRID[layout] || LAYOUT_GRID["image-left"];
}

export default function VerticalFeatureSlide({
  slides = [],
  headerTitle,
  headerDesc,
  layout = "image-left",
  btnText = "Learn More",
  btnHref = "#",
  showStep = true,
  showBtn = true,
  showDesc = true,
}) {
  const TOTAL_PANELS = slides.length + 1;
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const handleScroll = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrolled = window.scrollY - sectionTop;
      const scrollHeight = section.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(scrolled / scrollHeight, 0), 1);
      const totalSlide = (TOTAL_PANELS - 1) * window.innerWidth;
      const translateX = progress * totalSlide;
      track.style.transform = `translateX(-${translateX}px)`;
      const index = Math.round(translateX / window.innerWidth);
      setActiveIndex(Math.min(index, TOTAL_PANELS - 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [TOTAL_PANELS]);

  if (!slides.length) return null;

  return (
    <section
      className="twm-section"
      ref={sectionRef}
      style={{ height: `${TOTAL_PANELS * 100}vh` }}
    >
      {/* STICKY WRAPPER */}
      <div className="twm-sticky-wrapper">
        {/* TRACK */}
        <div
          className="twm-track"
          ref={trackRef}
          style={{ width: `${TOTAL_PANELS * 100}vw` }}
        >
          {/* PANEL 0 — Header */}
          <div className="twm-header-panel">
            <div className="twm-header">
              <h2 className="twm-premium-title">{headerTitle}</h2>
              <p>{headerDesc}</p>
            </div>
          </div>

          {/* PANELS 1–N — Feature slides */}
          {slides.map((item, i) => {
            const layoutClass = getLayoutClass(layout, i);
            const isImageOnly = layout === "image-only";
            const isContentOnly = layout === "content-only";
            const isStacked =
              layout === "image-top" || layout === "image-bottom";

            return (
              <div className="twm-card" key={i}>
                <div className={layoutClass}>
                  {/* IMAGE */}
                  {!isContentOnly && (
                    <div className={`twm-image${isImageOnly ? " twm-image--full" : ""}`}>
                      <img src={item.img} alt={item.title} />
                    </div>
                  )}

                  {/* CONTENT */}
                  <div className={`twm-content${isImageOnly ? " twm-content--overlay" : ""}`}>
                    {showStep && (
                      <div className="twm-step">
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <div className="twm-line" />
                      </div>
                    )}

                    <h2>{item.title}</h2>

                    {item.description && (
                      <p className="twm-card-desc">{item.description}</p>
                    )}

                    {showDesc && item.desc?.length > 0 && (
                      <div className="twm-desc">
                        {item.desc.map((line, j) => {
                          const parts = line.split(" — ");
                          return (
                            <div key={j} className="twm-desc-item">
                              <span className="twm-desc-heading">{parts[0]}</span>
                              {parts.length > 1 && (
                                <span className="twm-desc-body">
                                  {parts.slice(1).join(" — ")}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {showBtn && (
                      <a href={btnHref} className="twm-btn">
                        {btnText} <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* PROGRESS DOTS */}
        <div className="twm-progress-bar">
          {Array.from({ length: TOTAL_PANELS }).map((_, i) => (
            <div
              key={i}
              className={`twm-progress-dot${activeIndex === i ? " twm-dot-active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}