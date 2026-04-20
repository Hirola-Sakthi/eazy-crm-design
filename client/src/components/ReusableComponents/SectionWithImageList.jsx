import React from "react";
import { CheckCircle } from "lucide-react";
import "../ReusableComponentsCss/SectionWithImage.css";

/**
 * SectionWithImage — Generic reusable section component.
 *
 * Props:
 * @param {string}   title          - Main heading text
 * @param {string}   titleBrand     - Gradient highlighted part of the heading
 * @param {string}   description    - Paragraph below the heading
 * @param {Array}    features       - Array of { strong, text } objects for checklist items
 * @param {string}   imageSrc       - Image source path
 * @param {string}   imageAlt       - Image alt text
 * @param {string}   layout         - "all-left" | "all-right" | "alternative" | "single-card" | "left-only" | "right-only"
 * @param {string}   bgColor        - Background color of section (default: "#ffffff")
 * @param {string}   gradientFrom   - Gradient start color for titleBrand (default: "#2a2a72")
 * @param {string}   gradientTo     - Gradient end color for titleBrand (default: "#1338be")
 * @param {string}   iconColor      - Color of the CheckCircle icons (default: "#1338fe")
 * @param {number}   index          - Index of section (used for "alternative" layout)
 */
export default function SectionWithImage({
  title,
  titleBrand,
  description,
  features,
  imageSrc,
  imageAlt,
  layout = "all-left",
  bgColor = "#ffffff",
  gradientFrom = "#2a2a72",
  gradientTo = "#1338be",
  iconColor = "#1338fe",
  index = 0,
}) {
  const isTextOnly = layout === "left-only" || layout === "right-only";

  const textLeft =
    layout === "all-left"
      ? true
      : layout === "all-right"
        ? false
        : layout === "alternative"
          ? index % 2 === 0
          : layout === "single-card"
            ? false
            : index % 2 === 0;

  const textOnlyAlign = layout === "right-only" ? "right" : "left";

  const textColumn = (
    <div
      className={`swi-first-column ${isTextOnly ? "swi-text-only" : ""}`}
      style={
        isTextOnly
          ? {
              textAlign: textOnlyAlign,
              alignItems: textOnlyAlign === "right" ? "flex-end" : "flex-start",
            }
          : {}
      }
    >
      <div className="swi-top-content">
        <h2 className="swi-title">
          {title}{" "}
          <span
            className="swi-title-brand"
            style={{
              background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {titleBrand}
          </span>
        </h2>
        <p className="swi-desc">{description}</p>
      </div>

      {features?.length > 0 && (
        <div className="swi-bottom-content">
          {features.map((feature, i) => (
            <div
              className="swi-feature"
              key={i}
              style={
                textOnlyAlign === "right" ? { justifyContent: "flex-end" } : {}
              }
            >
              <CheckCircle className="swi-icon" style={{ color: iconColor }} />
              <span>
                <strong>{feature.strong}</strong> {feature.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const imageColumn = (
    <div className="swi-second-column">
      <div className="swi-main-img">
        <img src={imageSrc} alt={imageAlt} className="swi-banner-img" />
      </div>
    </div>
  );

  if (isTextOnly) {
    return (
      <section className="swi-section" style={{ background: bgColor }}>
        <div
          className={`swi-container swi-container-only ${
            textOnlyAlign === "right" ? "swi-align-right" : "swi-align-left"
          }`}
        >
          {textColumn}
        </div>
      </section>
    );
  }

  return (
    <section className="swi-section" style={{ background: bgColor }}>
      <div className="swi-container">
        {textLeft ? (
          <>
            {textColumn}
            {imageColumn}
          </>
        ) : (
          <>
            {imageColumn}
            {textColumn}
          </>
        )}
      </div>
    </section>
  );
}
