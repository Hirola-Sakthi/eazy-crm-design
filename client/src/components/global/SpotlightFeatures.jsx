import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import './SpotlightFeatures.css';

const SpotlightFeatures = ({ features = [] }) => {
  return (
    <div className="global-spotlight-grid container">
      {features.map((f, i) => (
        <SpotlightCard key={i} feature={f} index={i} />
      ))}
    </div>
  );
};

const SpotlightCard = ({ feature, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const background = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(19, 56, 190, 0.1), transparent 80%)`;

  return (
    <motion.div
      className="global-spotlight-card group"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="global-spotlight-layer"
        style={{ background }}
      />
      
      <div className="global-spotlight-content">
        <div className="global-spotlight-icon-wrap">
          {feature.icon && React.cloneElement(feature.icon, { size: 26 })}
        </div>
        <h3 className="global-spotlight-title">{feature.title}</h3>
        <p className="global-spotlight-desc">{feature.description}</p>
      </div>
    </motion.div>
  );
};

export default SpotlightFeatures;
