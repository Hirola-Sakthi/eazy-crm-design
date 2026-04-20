 import React from "react";
import { motion } from "framer-motion";
 
export default function EmeetHero1({
  title,
  titleHighlight,
  titleSuffix,
  description,
  buttonText,
  spotsText,
  logoLabel,
  logos = [],
  variant = "white",
}) {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <section className={`Emeet-hero1-section Emeet-hero1-${variant}`}>
      <div className="Emeet-hero1-blob Emeet-hero1-blob-1" />
      <div className="Emeet-hero1-blob Emeet-hero1-blob-2" />

      <div className="Emeet-hero1-container">
        <div className="Emeet-hero1-slide-content">

          <h1 className="Emeet-hero1-title">
            {title}{" "}
            {titleHighlight && (
              <span className="Emeet-hero1-highlight">{titleHighlight}</span>
            )}{" "}
            {titleSuffix}
          </h1>

          {description && (
            <p className="Emeet-hero1-desc">{description}</p>
          )}

          <div className="Emeet-hero1-actions">
            {buttonText && (
              <motion.button
                className="Emeet-hero1-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {buttonText}
              </motion.button>
            )}

            {spotsText && (
              <div className="Emeet-hero1-spots">{spotsText}</div>
            )}
          </div>

        </div>

        {logos.length > 0 && (
          <div className="Emeet-hero1-logo-section">
            {logoLabel && (
              <span className="Emeet-hero1-logo-label">{logoLabel}</span>
            )}
            <div className="Emeet-hero1-carousel-outer">
              <div className="Emeet-hero1-carousel-track">
                {duplicatedLogos.map((logo, index) => (
                  <div key={index} className="Emeet-hero1-logo-item">
                    {logo.src ? (
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="Emeet-hero1-logo-img"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "block";
                        }}
                      />
                    ) : null}
                    <span
                      className="Emeet-hero1-logo-text"
                      style={{
                        display: logo.src ? "none" : "block",
                        fontSize: "20px",
                        fontWeight: "700",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {logo.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}