 import React from "react";
import "../ReusableComponentsCss/WhyIntegrationsMatterOne.css";

/**
 * WhyIntegrationsMatter1
 * ─────────────────────────────────────────────────────────────────
 * All data comes from props — nothing hardcoded inside.
 *
 * LAYOUT PROP:
 *   "split"        left cards | centre image | right cards  (default)
 *   "all-left"     all cards on left column, image on right
 *   "all-right"    image on left, all cards on right column
 *   "image-only"   centre image only, no cards
 *   "cards-only"   cards grid only, no image
 *
 * PROPS:
 *   titleHighlight  {string}   — rotated blue word
 *   titlePrefix     {string}   — text before highlight  (default "Why")
 *   titleSuffix     {string}   — text after highlight   (default "Matter")
 *   subtitle        {string}   — paragraph under heading
 *   image           {string}   — image src
 *   imageAlt        {string}   — image alt
 *   cards           {Array}    — [{ icon, title, desc }]
 *   layout          {string}   — see above
 */
export default function WhyIntegrationsMatterOne({
  titleHighlight = "",
  titlePrefix = "",
  titleSuffix = "",
  subtitle = "",
  image = "",
  imageAlt = "",
  cards = [],
  layout = "split",
}) {
  const half = Math.ceil(cards.length / 2);

  // which cards go where based on layout
  const leftCards =
    layout === "all-right" ? [] :
    layout === "all-left"  ? cards :
    cards.slice(0, half);

  const rightCards =
    layout === "all-left"  ? [] :
    layout === "all-right" ? cards :
    cards.slice(half);

  const showImage = layout !== "cards-only";
  const showCards = layout !== "image-only";

  const CardBlock = ({ items }) =>
    !items.length ? null : (
      <div className="wim1-column">
        {items.map((card, i) => (
          <div className="wim1-card" key={i}>
            {card.icon && <div className="wim1-icon">{card.icon}</div>}
            <h4>{card.title}</h4>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    );

  return (
    <section className="wim1-section">
      <div className="wim1-container">

        <h2 className="wim1-title">
          {titlePrefix && <>{titlePrefix} </>}
          {titleHighlight && (
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {titleHighlight}
            </span>
          )}
          {titleSuffix && <> {titleSuffix}</>}
        </h2>

        {subtitle && <p className="wim1-subtitle">{subtitle}</p>}

        <div className={`wim1-grid wim1-grid--${layout}`}>

          {/* Left cards: split or all-left */}
          {showCards && (layout === "split" || layout === "all-left") && (
            <CardBlock items={leftCards} />
          )}

          {/* Image */}
          {showImage && image && (
            <div className="wim1-image-wrapper">
              <img src={image} alt={imageAlt} />
            </div>
          )}

          {/* Right cards: split or all-right */}
          {showCards && (layout === "split" || layout === "all-right") && (
            <CardBlock items={rightCards} />
          )}

          {/* Cards only layout — all in one block */}
          {layout === "cards-only" && <CardBlock items={cards} />}

        </div>
      </div>
    </section>
  );
}


