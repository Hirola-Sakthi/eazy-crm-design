import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./BrandLogoHero.css";

/**
 * BrandLogoHero
 * A premium hero section with infinite logo scroll AND automated content carousel.
 *
 * Props:
 *  - slides         {Array}  - Array of { titlePrefix, titleHighlight, titleSuffix, description, buttonText, spotsText }
 *  - logos          {Array}  - Array of { name, src } for infinite scroll
 *  - variant        {string} - 'premium-blue' or 'gradient'
 *  - interval       {number} - Duration between slide changes (ms)
 */
export default function BrandLogoHero({
  slides: customSlides = [],
  logos = [],
  variant = "premium-blue",
  interval = 5000,
}) {
  const defaultSlides = [
    {
      titlePrefix: "Unlimited email design.",
      titleHighlight: "One low-priced",
      titleSuffix: "monthly rate.",
      description: "With eazy-crm, you can get unlimited design requests, and revisions for 70% less than the cost of a full-time designer.",
      buttonText: "See our plans",
      spotsText: "4 SPOTS STILL AVAILABLE",
    },
    {
      titlePrefix: "Scale your revenue.",
      titleHighlight: "AI-Powered",
      titleSuffix: "sales engine.",
      description: "Automate your lead generation and follow-ups with our proprietary Eazy AI. Stop wasting time on manual entry.",
      buttonText: "Start Growth",
      spotsText: "ONLY 2 DEMOS LEFT TODAY",
    },
    {
      titlePrefix: "Collaborate seamlessly.",
      titleHighlight: "Unified",
      titleSuffix: "team workflow.",
      description: "Keep your entire sales, marketing, and support teams aligned on a single source of truth. One platform, infinite possibilities.",
      buttonText: "Join the Team",
      spotsText: "TRUSTED BY 500+ TEAMS",
    },
  ];

  const slides = customSlides.length > 0 ? customSlides : defaultSlides;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle logic
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [isPaused, slides.length, interval]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsPaused(true);
    // Resume auto-cycle after some time of inactivity
    setTimeout(() => setIsPaused(false), 10000);
  };

  // Default logos if none provided
  const defaultLogos = [
    { name: "Articulate", src: "https://cdn.worldvectorlogo.com/logos/articulate.svg" },
    { name: "Mailchimp", src: "https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg" },
    { name: "Microsoft", src: "https://cdn.worldvectorlogo.com/logos/microsoft-5.svg" },
    { name: "Mybite", src: "https://cdn.worldvectorlogo.com/logos/native-instruments-1.svg" },
    { name: "Uber", src: "https://cdn.worldvectorlogo.com/logos/uber-15.svg" },
    { name: "Google", src: "https://cdn.worldvectorlogo.com/logos/google-2015.svg" },
    { name: "Apple", src: "https://cdn.worldvectorlogo.com/logos/apple-11.svg" },
    { name: "Amazon", src: "https://cdn.worldvectorlogo.com/logos/amazon-icon.svg" },
    { name: "Meta", src: "https://cdn.worldvectorlogo.com/logos/meta-7.svg" },
    { name: "Salesforce", src: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg" },
    { name: "Slack", src: "https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" },
    { name: "Zoom", src: "https://cdn.worldvectorlogo.com/logos/zoom-communications-logo.svg" },
  ];

  const displayLogos = logos.length > 0 ? logos : defaultLogos;
  const duplicatedLogos = [...displayLogos, ...displayLogos];

  const slideData = slides[currentIndex];

  // Animation Variants
  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <section className={`blh-section blh-${variant}`}>
      {/* Decorative Background Elements */}
      <div className="blh-blob blh-blob-1" />
      <div className="blh-blob blh-blob-2" />

      <div className="blh-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={slideVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="blh-slide-content"
          >
            {/* Title */}
            <h1 className="blh-title">
              {slideData.titlePrefix}{" "}
              <span className="blh-highlight">{slideData.titleHighlight}</span>{" "}
              {slideData.titleSuffix}
            </h1>

            {/* Description */}
            <p className="blh-desc">
              {slideData.description}
            </p>

            {/* Actions */}
            <div className="blh-actions">
              <motion.button
                className="blh-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {slideData.buttonText}
              </motion.button>

              {/* Dots Indicator */}
              <div className="blh-dots">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleDotClick(i)}
                    className={`blh-dot ${i === currentIndex ? "active" : ""}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Spots Status */}
              <div className="blh-spots">{slideData.spotsText}</div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Brand Logo Section (Static at bottom) */}
        <div className="blh-logo-section">
          <span className="blh-logo-label">Trusted by innovative companies</span>
          
          <div className="blh-carousel-outer">
            <div className="blh-carousel-track">
              {duplicatedLogos.map((logo, index) => (
                <div key={index} className="blh-logo-item">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="blh-logo-img"
                    onError={(e) => {
                      e.target.style.display = "none";
                      const fallback = e.target.parentElement.querySelector(".blh-logo-text");
                      if (fallback) fallback.style.display = "block";
                    }}
                  />
                  <span 
                    className="blh-logo-text" 
                    style={{ 
                      display: "none",
                      fontSize: "20px",
                      fontWeight: "700",
                      letterSpacing: "0.05em",
                      color: variant === "white" ? "#0f172a" : "#fff"
                    }}
                  >
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
