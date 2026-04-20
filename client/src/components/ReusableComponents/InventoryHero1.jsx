 import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * InventoryHero1
 * A premium hero section with infinite logo scroll AND automated content carousel.
 *
 * Props:
 *  - slides           {Array}   - REQUIRED. Array of { titlePrefix, titleHighlight, titleSuffix, description, buttonText, spotsText }
 *  - logos            {Array}   - REQUIRED. Array of { name, src } for infinite scroll
 *  - variant          {string}  - 'premium-blue' | 'gradient' | 'white'
 *  - interval         {number}  - Duration between slide changes in ms (default: 5000)
 *  - logoLabel        {string}  - Label above the logo carousel (default: "Trusted by innovative companies")
 *  - scrollSpeed      {number}  - Logo scroll animation duration in seconds (default: 30)
 *  - pauseOnDotClick  {number}  - How long (ms) to pause auto-advance after dot click (default: 10000)
 *  - showLogos        {boolean} - Show or hide the logo carousel section (default: true)
 *  - showDots         {boolean} - Show or hide slide indicator dots (default: true)
 *  - showSpots        {boolean} - Show or hide the spotsText line (default: true)
 */

export default function InventoryHero1({
  slides,
  logos,
  variant = "white",
  interval = 5000,
  logoLabel = "Trusted by innovative companies",
  scrollSpeed = 30,
  pauseOnDotClick = 10000,
  showLogos = true,
  showDots = true,
  showSpots = true,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!slides?.length || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [isPaused, slides?.length, interval]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), pauseOnDotClick);
  };

  if (!slides?.length) return null;

  const duplicatedLogos = logos?.length ? [...logos, ...logos] : [];
  const slideData = slides[currentIndex];

  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <section className={`IMHero1-section IMHero1-${variant}`}>
      <div className="IMHero1-blob IMHero1-blob-1" />
      <div className="IMHero1-blob IMHero1-blob-2" />

      <div className="IMHero1-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={slideVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="IMHero1-slide-content"
          >
            <h1 className="IMHero1-title">
              {slideData.titlePrefix}{" "}
              <span className="IMHero1-highlight">{slideData.titleHighlight}</span>{" "}
              {slideData.titleSuffix}
            </h1>

            <p className="IMHero1-desc">{slideData.description}</p>

            <div className="IMHero1-actions">
              <motion.button
                className="IMHero1-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {slideData.buttonText}
              </motion.button>

              {showDots && (
                <div className="IMHero1-dots">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handleDotClick(i)}
                      className={`IMHero1-dot${i === currentIndex ? " active" : ""}`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              )}

              {showSpots && (
                <div className="IMHero1-spots">{slideData.spotsText}</div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {showLogos && logos?.length > 0 && (
          <div className="IMHero1-logo-section">
            <span className="IMHero1-logo-label">{logoLabel}</span>
            <div className="IMHero1-carousel-outer">
              <div
                className="IMHero1-carousel-track"
                style={{ animationDuration: `${scrollSpeed}s` }}
              >
                {duplicatedLogos.map((logo, index) => (
                  <div key={index} className="IMHero1-logo-item">
                    {logo.src ? (
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="IMHero1-logo-img"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "block";
                        }}
                      />
                    ) : null}
                    <span
                      className="IMHero1-logo-text"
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