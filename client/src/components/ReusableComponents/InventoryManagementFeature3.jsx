 import React from "react";

/**
 * InventoryManagementFeature3 — Global Alternating Feature Rows Component
 *
 * Props:
 *  - features      {Array}   - REQUIRED. Array of feature objects (see shape below)
 *  - badge         {string}  - Small label above the heading (default: "AI-Powered Inventory")
 *  - heading       {string}  - Main section heading
 *  - description   {string}  - Section subheading paragraph
 *  - btnText       {string}  - CTA button label per row (default: "Learn More")
 *  - layout        {string}  - Row image/content arrangement:
 *                               "alternate"    → odd=image-left, even=image-right (default)
 *                               "image-left"   → image always on the left
 *                               "image-right"  → image always on the right
 *  - showPoints    {boolean} - Show/hide bullet points (default: true)
 *  - showBtn       {boolean} - Show/hide Learn More button (default: true)
 *  - showBadge     {boolean} - Show/hide the top badge (default: true)
 *
 * Feature shape:
 *  {
 *    title  : string,
 *    desc   : string,
 *    img    : string,       // image URL
 *    points : string[],     // bullet point lines (optional)
 *  }
 */

function IMF3PremiumRow({ item, index, layout, btnText, showPoints, showBtn }) {
  let isReverse;
  if (layout === "alternate") isReverse = index % 2 !== 0;
  else if (layout === "image-right") isReverse = true;
  else isReverse = false; // image-left

  return (
    <div className={`imf3-premium-row${isReverse ? " imf3-reverse" : ""}`}>
      {/* IMAGE */}
      <div className="imf3-premium-image">
        <div className="imf3-image-frame">
          <img src={item.img} alt={item.title} />
        </div>
      </div>

      {/* CONTENT */}
      <div className="imf3-premium-content">
        <h3>{item.title}</h3>
        <p>{item.desc}</p>

        {showPoints && item.points?.length > 0 && (
          <ul className="imf3-feature-points">
            {item.points.map((pt, i) => (
              <li key={i} className="imf3-point-item">
                <span className="imf3-point-icon">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="7" fill="rgba(19,56,190,0.1)" />
                    <path
                      d="M4 7l2 2 4-4"
                      stroke="#1338be"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {pt}
              </li>
            ))}
          </ul>
        )}

        {showBtn && (
          <button className="imf3-learn-btn">
            {btnText} <span className="imf3-btn-arrow">→</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function InventoryManagementFeature3({
  features = [],
  badge = "AI-Powered Inventory",
  heading,
  description,
  btnText = "Learn More",
  layout = "alternate",
  showPoints = true,
  showBtn = true,
  showBadge = true,
}) {
  if (!features.length) return null;

  return (
    <section className="imf3-premium-section">
      <div className="imf3-premium-bg" />
      <div className="imf3-container">

        {/* ── SECTION HEADER ── */}
        <div className="imf3-section-header">
          {showBadge && (
            <div className="imf3-section-badge">
              <span className="imf3-badge-dot" />
              {badge}
            </div>
          )}
          {heading && <h2>{heading}</h2>}
          {description && <p>{description}</p>}
        </div>

        {/* ── FEATURE ROWS ── */}
        <div className="imf3-rows">
          {features.map((item, index) => (
            <IMF3PremiumRow
              key={index}
              item={item}
              index={index}
              layout={layout}
              btnText={btnText}
              showPoints={showPoints}
              showBtn={showBtn}
            />
          ))}
        </div>

      </div>
    </section>
  );
}