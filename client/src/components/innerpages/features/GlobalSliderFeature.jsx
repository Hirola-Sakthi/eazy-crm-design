 import React, { useState, useEffect, useRef } from "react";

/**
 * GlobalSliderFeature
 * ─────────────────────────────────────────────────────────────────
 * A fully reusable slider + feature-cards section.
 *
 * LAYOUT PROP — controls image/content column order:
 *   "image-left"    image on left,  content on right  (default)
 *   "image-right"   image on right, content on left
 *   "image-only"    image column only (no cards, full width slider)
 *   "content-only"  content/cards only (no image slider)
 *
 * CARD VARIANT PROP — controls how each feature card looks:
 *   "icon-text"     icon + title + description  (default)
 *   "image-card"    thumbnail image + title + description
 *   "number-card"   auto-numbered index + title + description
 *   "badge-card"    coloured tag badge + title + description
 *   "minimal"       title + description only, no icon/image
 *
 * ITEMS SHAPE:
 *  {
 *    icon        : ReactNode   (for "icon-text")
 *    image       : string      (src — used as slide image always; also thumbnail for "image-card")
 *    tag         : string      (for "badge-card")
 *    title       : string
 *    desc        : string
 *  }
 *
 * FULL PROPS LIST:
 *  - layout          {"image-left"|"image-right"|"image-only"|"content-only"}
 *  - cardVariant     {"icon-text"|"image-card"|"number-card"|"badge-card"|"minimal"}
 *  - titleHighlight  string   — rotated blue label
 *  - titleRest       string   — plain heading continuation
 *  - description     string   — paragraph under heading
 *  - items           Array    — feature data (see shape above)
 *  - autoPlayMs      number   — autoplay interval in ms (default 3000, 0 = off)
 *  - sectionBg       string   — CSS background value (default "#ffffff")
 */
export default function GlobalSliderFeature({
  layout = "image-left",
  cardVariant = "icon-text",
  titleHighlight = "",
  titleRest = "",
  description = "",
  items = [],
  autoPlayMs = 3000,
  sectionBg = "#ffffff",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);

  const showImage   = layout !== "content-only";
  const showContent = layout !== "image-only";
  const imageRight  = layout === "image-right";

  // ── auto-play ──────────────────────────────────────────────────
  const startAutoPlay = () => {
    if (!autoPlayMs || !showImage) return;
    intervalRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % items.length);
        setAnimating(false);
      }, 350);
    }, autoPlayMs);
  };

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, [items.length, autoPlayMs]);

  const goTo = (index) => {
    if (index === activeIndex) return;
    clearInterval(intervalRef.current);
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex(index);
      setAnimating(false);
      startAutoPlay();
    }, 350);
  };

  if (!items.length) return null;

  const active = items[activeIndex];

  // ── card renderer ──────────────────────────────────────────────
  const renderCard = (item, index) => {
    const isActive = index === activeIndex;
    const baseClass = `gsf-card${isActive ? " gsf-card--active" : ""}`;

    switch (cardVariant) {
      case "image-card":
        return (
          <div className={`${baseClass} gsf-card--image-card`} key={index} onClick={() => goTo(index)}>
            {item.image && (
              <div className="gsf-card-thumb">
                <img src={item.image} alt={item.title} />
              </div>
            )}
            <div className="gsf-card-body">
              <h4 className="gsf-card-title">{item.title}</h4>
              <p className="gsf-card-desc">{item.desc}</p>
            </div>
          </div>
        );

      case "number-card":
        return (
          <div className={`${baseClass} gsf-card--number-card`} key={index} onClick={() => goTo(index)}>
            <div className="gsf-card-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="gsf-card-body">
              <h4 className="gsf-card-title">{item.title}</h4>
              <p className="gsf-card-desc">{item.desc}</p>
            </div>
          </div>
        );

      case "badge-card":
        return (
          <div className={`${baseClass} gsf-card--badge-card`} key={index} onClick={() => goTo(index)}>
            {item.tag && <span className="gsf-card-tag">{item.tag}</span>}
            <div className="gsf-card-body">
              <h4 className="gsf-card-title">{item.title}</h4>
              <p className="gsf-card-desc">{item.desc}</p>
            </div>
          </div>
        );

      case "minimal":
        return (
          <div className={`${baseClass} gsf-card--minimal`} key={index} onClick={() => goTo(index)}>
            <div className="gsf-card-body">
              <h4 className="gsf-card-title">{item.title}</h4>
              <p className="gsf-card-desc">{item.desc}</p>
            </div>
          </div>
        );

      // default: "icon-text"
      default:
        return (
          <div className={`${baseClass} gsf-card--icon-text`} key={index} onClick={() => goTo(index)}>
            {item.icon && <div className="gsf-card-icon">{item.icon}</div>}
            <div className="gsf-card-body">
              <h4 className="gsf-card-title">{item.title}</h4>
              <p className="gsf-card-desc">{item.desc}</p>
            </div>
          </div>
        );
    }
  };

  // ── image slider column ────────────────────────────────────────
  const sliderCol = showImage && (
    <div className="gsf-slider-col">
      <div className="gsf-slider">
        <div className={`gsf-slider-track ${animating ? "gsf-fade-out" : "gsf-fade-in"}`}>
          {active.image && (
            <img src={active.image} alt={active.title} className="gsf-slide-img" />
          )}
        </div>

        {/* Badge */}
        <div className={`gsf-slide-badge ${animating ? "gsf-fade-out" : "gsf-fade-in"}`}>
          {active.icon && (
            <span className="gsf-slide-badge-icon">{active.icon}</span>
          )}
          <span>{active.title}</span>
        </div>

        {/* Dots */}
        <div className="gsf-dots">
          {items.map((_, i) => (
            <button
              key={i}
              className={`gsf-dot${i === activeIndex ? " gsf-dot--active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );

  // ── content column ─────────────────────────────────────────────
  const contentCol = showContent && (
    <div className="gsf-content-col">
      <div className="gsf-content-header">
        {(titleHighlight || titleRest) && (
          <h2 className="gsf-title">
            {titleHighlight && (
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {titleHighlight}
              </span>
            )}{" "}
            {titleRest && <><br />{titleRest}</>}
          </h2>
        )}
        {description && <p className="gsf-description">{description}</p>}
      </div>

      <div className={`gsf-cards gsf-cards--${cardVariant}`}>
        {items.map((item, i) => renderCard(item, i))}
      </div>
    </div>
  );

  return (
    <section className="gsf-section" style={{ background: sectionBg }}>
      <div className={`gsf-container${layout === "image-only" || layout === "content-only" ? " gsf-container--single" : ""}`}>
        {imageRight ? (
          <>{contentCol}{sliderCol}</>
        ) : (
          <>{sliderCol}{contentCol}</>
        )}
      </div>
    </section>
  );
}