import React from 'react';
import ParallaxFeatureCard from './ParallaxFeatureCard';
import './ParallaxGrid.css';

const ParallaxFeatureGrid = ({ features = [] }) => {
  return (
    <div className="global-parallax-grid-wrapper container">
      <div className="global-parallax-grid">
        {features.map((feature, idx) => (
          <ParallaxFeatureCard key={idx} feature={feature} />
        ))}
      </div>
    </div>
  );
};

export default ParallaxFeatureGrid;
