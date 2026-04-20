import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './CarouselFaq.css';

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    scale: 0.95,
  }),
};

const CarouselFaq = ({ faqs = [] }) => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection) => {
    const nextIndex = (page + newDirection + faqs.length) % faqs.length;
    setPage([nextIndex, newDirection]);
  };

  const setIndex = (index) => {
    const dir = index > page ? 1 : -1;
    setPage([index, dir]);
  };

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="global-carousel-faq-container">
      <div className="global-carousel-main">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.4 }
            }}
            className="global-carousel-card"
          >
            <div className="global-carousel-quote-box">
              <Quote size={48} fill="currentColor" stroke="none" />
            </div>
            
            <div className="global-carousel-card-content">
              <h3 className="global-carousel-question">{faqs[page]?.question}</h3>
              <p className="global-carousel-answer">{faqs[page]?.answer}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button className="global-carousel-nav-btn global-prev" onClick={() => paginate(-1)} aria-label="Previous">
          <ChevronLeft size={24} />
        </button>
        <button className="global-carousel-nav-btn global-next" onClick={() => paginate(1)} aria-label="Next">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="global-carousel-pagination">
        {faqs.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`global-pagination-dot ${i === page ? 'global-dot-active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CarouselFaq;
