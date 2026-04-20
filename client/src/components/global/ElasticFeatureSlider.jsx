import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './ElasticFeatureSlider.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const ElasticFeatureSlider = ({
  features = [],
  autoPlaySpeed = 5000,
  title = "Elastic Feature Slider",
  titleHighlight = "Feature Slider",
  subtitle = "Experience high-energy platform highlights with specialized rubber-band transitions."
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % features.length);
  }, [features.length]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
  }, [features.length]);

  // Auto-play logic
  useEffect(() => {
    if (isPaused || features.length <= 1) return;
    const timer = setInterval(nextSlide, autoPlaySpeed);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, autoPlaySpeed, features.length]);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? 15 : -15
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 250, // Higher stiffness for "Elastic" feel
        damping: 20,
        mass: 0.5, // Lower mass for rapid snap
        duration: 0.6
      }
    },
    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? -15 : 15,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 25
      }
    })
  };

  const parts = title.split(titleHighlight);

  return (
    <div className="global-elastic-slider-container" id="elasticslider">
      <div className="global-elastic-header">
        <h2 className="global-elastic-title">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
              {parts.slice(1).join(titleHighlight)}
            </>
          ) : title}
        </h2>
        <p className="global-elastic-subtitle">{subtitle}</p>
      </div>

      <div
        className="global-elastic-slider-main"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button className="global-elastic-nav-btn global-prev" onClick={prevSlide} aria-label="Previous Slide">
          <LucideIcons.ChevronLeft size={28} />
        </button>

        <div className="global-elastic-viewport">
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="global-elastic-slide"
            >
              <div className="global-elastic-card-outer">
                <div className="global-elastic-card-inner">
                  <div className={`global-elastic-card-visual${features[currentIndex]?.image ? " global-has-image" : ""}`}>
                    {features[currentIndex]?.image ? (
                      <img
                        src={features[currentIndex].image}
                        alt={features[currentIndex]?.title}
                        className="global-elastic-card-img"
                      />
                    ) : (
                      <div className="global-elastic-icon-reveal">
                        <IconPlaceholder name={features[currentIndex]?.iconName} size={80} className="text-[#1338be]" />
                      </div>
                    )}
                  </div>

                  <div className="global-elastic-card-info">
                    <span className="global-elastic-slide-count">Feature 0{currentIndex + 1}</span>
                    <h3>{features[currentIndex]?.title}</h3>
                    <p>{features[currentIndex]?.description}</p>


                  </div>
                </div>

                {/* Auto-play progress bar */}
                {!isPaused && (
                  <motion.div
                    key={`progress-${currentIndex}`}
                    className="global-elastic-progress-bar"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: autoPlaySpeed / 1000, ease: "linear" }}
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="global-elastic-nav-btn global-next" onClick={nextSlide} aria-label="Next Slide">
          <LucideIcons.ChevronRight size={28} />
        </button>
      </div>

      <div className="global-elastic-pagination">
        {features.map((_, idx) => (
          <button
            key={idx}
            className={cn("global-elastic-dot", idx === currentIndex && "active")}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ElasticFeatureSlider;
