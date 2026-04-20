import React from 'react';
import { motion } from 'framer-motion';
import './BentoFeatureGrid.css';

const BentoFeatureGrid = ({ features = [], columns = 3 }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="global-bento-grid-container container">
      <motion.div
        className={`global-bento-grid cols-${columns}`}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {features.map((feature, idx) => (
          <motion.div key={idx} className="global-bento-card" variants={itemVariants}>
            <div className="global-bento-icon-wrapper">
              {feature.icon && React.cloneElement(feature.icon, { size: 26 })}
            </div>
            <h3 className="global-bento-title">{feature.title}</h3>
            <p className="global-bento-description">{feature.description}</p>
          </motion.div>
        ))}

      </motion.div>
    </div>
  );
};

export default BentoFeatureGrid;
