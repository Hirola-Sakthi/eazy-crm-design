import React from 'react';
import { motion } from 'framer-motion';
import './MasonryFeatureWall.css';

const MasonryFeatureWall = ({ features = [] }) => {
  return (
    <div className="global-masonry-wall-container container">
      <div className="global-masonry-grid">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            className="global-masonry-item"
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ 
              type: "spring",
              stiffness: 80,
              damping: 20,
              mass: 1,
              delay: i * 0.08
            }}

          >
            <div className="global-masonry-media-wrap">
              {feature.media}
            </div>
            <div className="global-masonry-content-wrap">
              <h4 className="global-masonry-title">{feature.title}</h4>
              <p className="global-masonry-description">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MasonryFeatureWall;
