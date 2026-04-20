 import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function VerticalFeatureSlide({
  slides            = [],
  headerTitle,
  headerParagraph   = "",
  ctaLabel          = "Learn More",
  ctaHref           = "#",
  showHeader        = true,
  showDescription   = true,
  showBullets       = true,
  showCta           = true,
  showProgressDots  = true,
  imagePosition     = "left",   // "left" | "right"
  forceVertical     = false,    // true = always stack vertically, no horizontal scroll
}) {
  const TOTAL_PANELS = showHeader ? slides.length + 1 : slides.length;

  const sectionRef = useRef(null);
  const stickyRef  = useRef(null);
  const trackRef   = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (forceVertical) return;

    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const handleScroll = () => {
      const sectionTop   = section.getBoundingClientRect().top + window.scrollY;
      const scrolled     = window.scrollY - sectionTop;
      const scrollHeight = section.offsetHeight - window.innerHeight;

      const progress   = Math.min(Math.max(scrolled / scrollHeight, 0), 1);
      const totalSlide = (TOTAL_PANELS - 1) * window.innerWidth;
      const translateX = progress * totalSlide;

      track.style.transform = `translateX(-${translateX}px)`;

      const index = Math.round(translateX / window.innerWidth);
      setActiveIndex(Math.min(index, TOTAL_PANELS - 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [TOTAL_PANELS, forceVertical]);

  return (
    <section
      className={`vertical-feature-slide-section${forceVertical ? " vertical-feature-slide-force-vertical" : ""}`}
      ref={sectionRef}
      style={forceVertical ? {} : { height: `${TOTAL_PANELS * 100}vh` }}
    >
      <div
        className={`vertical-feature-slide-sticky-wrapper${forceVertical ? " vertical-feature-slide-no-sticky" : ""}`}
        ref={stickyRef}
      >
        <div
          className="vertical-feature-slide-track"
          ref={trackRef}
          style={forceVertical ? {} : { width: `${TOTAL_PANELS * 100}vw` }}
        >
          {/* ── HEADER PANEL ── */}
          {showHeader && (
            <div className="vertical-feature-slide-header-panel">
              <div className="vertical-feature-slide-header">
                {/* If headerTitle is plain text, render with styled spans.
                    If it's JSX, it renders as-is. */}
                {typeof headerTitle === "string" ? (
                  <h2 className="vertical-feature-slide-premium-title">
                    {headerTitle}
                  </h2>
                ) : (
                  <h2 className="vertical-feature-slide-premium-title">
                    {headerTitle}
                  </h2>
                )}

                {headerParagraph && (
                  <p>{headerParagraph}</p>
                )}
              </div>
            </div>
          )}

          {/* ── FEATURE SLIDES ── */}
          {slides.map((item, i) => (
            <div className="vertical-feature-slide-card" key={i}>
              <div
                className={`vertical-feature-slide-inner${imagePosition === "right" ? " vertical-feature-slide-image-right" : ""}`}
              >
                {/* IMAGE */}
                <div className="vertical-feature-slide-image">
                  <img src={item.img} alt={item.title} />
                </div>

                {/* CONTENT */}
                <div className="vertical-feature-slide-content">
                  <div className="vertical-feature-slide-step">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <div className="vertical-feature-slide-line" />
                  </div>

                  <h2>{item.title}</h2>

                  {showDescription && item.description && (
                    <p className="vertical-feature-slide-card-desc">
                      {item.description}
                    </p>
                  )}

                  {showBullets && item.desc && (
                    <div className="vertical-feature-slide-desc">
                      {item.desc.map((line, j) => (
                        <p key={j}>{line}</p>
                      ))}
                    </div>
                  )}

                  {showCta && (
                    <a href={ctaHref} className="vertical-feature-slide-btn">
                      {ctaLabel} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── PROGRESS DOTS ── */}
        {showProgressDots && !forceVertical && (
          <div className="vertical-feature-slide-progress-bar">
            {Array.from({ length: TOTAL_PANELS }).map((_, i) => (
              <div
                key={i}
                className={`vertical-feature-slide-progress-dot${activeIndex === i ? " vertical-feature-slide-dot-active" : ""}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}