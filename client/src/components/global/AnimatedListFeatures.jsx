import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedListFeatures.css';

const AnimatedListFeatures = ({ features = [] }) => {
  return (
    <div className="animated-list container">
      <div className="global-animated-list-wrapper">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="global-animated-list-item"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: i * 0.1 
            }}
            whileHover={{ x: 12, transition: { type: "spring", stiffness: 300 } }}
          >
            <div className="global-list-icon-box">
              {f.icon && React.cloneElement(f.icon, { size: 24 })}
            </div>
            <div className="global-list-content">
              <h4 className="global-list-title">{f.title}</h4>
              <p className="global-list-desc">{f.description}</p>
            </div>
            <div className="global-list-arrow">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedListFeatures;
