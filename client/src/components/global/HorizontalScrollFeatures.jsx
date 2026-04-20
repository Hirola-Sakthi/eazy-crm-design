import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import './HorizontalScrollFeatures.css';
import React, { useRef } from 'react';

const HorizontalScrollFeatures = ({ features = [] }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  // Create a smoothed version of the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Transform smoothed progress into horizontal movement
  const x = useTransform(smoothProgress, [0, 1], ['0%', '-70%']);


  return (
    <div ref={targetRef} className="global-horizontal-scroll-section">
      <div className="global-sticky-container">
        <motion.div style={{ x }} className="global-horizontal-track d-flex gap-4">
          {features.map((f, i) => (
            <div key={i} className="global-horizontal-card">
              <div className="global-horiz-icon-wrapper">
                {f.icon && React.cloneElement(f.icon, { size: 28 })}
              </div>
              <h3 className="global-horiz-title h5">{f.title}</h3>
              <p className="global-horiz-description">{f.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HorizontalScrollFeatures;
