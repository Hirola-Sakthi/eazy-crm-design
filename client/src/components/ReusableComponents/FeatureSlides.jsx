 import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

function SlideRow({ item, index, layout, ctaLabel }) {
  const imgLeft =
    layout === "all-left"     ? true
  : layout === "all-right"    ? false
  : layout === "image-only"   ? true
  : layout === "content-only" ? false
  : index % 2 === 0;

  const showImg     = layout !== "content-only";
  const showContent = layout !== "image-only";

  const imageCol = showImg && (
    <div className="feature-slides-image">
      <img src={item.img} alt={item.title} />
    </div>
  );

  const contentCol = showContent && (
    <div className="feature-slides-content">
      <div className="feature-slides-step">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <div className="feature-slides-line" />
      </div>

      <h2>{item.title}</h2>

      <div className="feature-slides-desc">
        {item.lead ? (
          <>
            <p>{item.lead}</p>
            <ul className="feature-slides-desc-bullets">
              {item.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </>
        ) : (
          item.desc.map((line, j) => <p key={j}>{line}</p>)
        )}
      </div>

      <a href="#" className="feature-slides-btn">
        {ctaLabel} <ArrowUpRight size={16} />
      </a>
    </div>
  );

  if (!showImg || !showContent) {
    return (
      <div className="feature-slides-card">
        <div className="feature-slides-inner feature-slides-inner--single">
          {imageCol}
          {contentCol}
        </div>
      </div>
    );
  }

  return (
    <div className="feature-slides-card">
      <div className="feature-slides-inner">
        {imgLeft ? <>{imageCol}{contentCol}</> : <>{contentCol}{imageCol}</>}
      </div>
    </div>
  );
}

export default function FeatureSlides({
  slides,
  ctaLabel = "Learn More",
  layout = "alternate",
}) {
  useEffect(() => {
    const cards = document.querySelectorAll(".feature-slides-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.classList.add("feature-slides-visible");
        });
      },
      { threshold: 0.3 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="feature-slides-section">
      <div className="feature-slides-container">
        {slides.map((item, i) => (
          <SlideRow
            key={i}
            item={item}
            index={i}
            layout={layout}
            ctaLabel={ctaLabel}
          />
        ))}
      </div>
    </section>
  );
}