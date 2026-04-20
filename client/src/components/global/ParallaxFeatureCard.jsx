import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './ParallaxFeatureCard.css';

const ParallaxFeatureCard = ({ feature }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Use springs for buttery smooth rotation
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // Map mouse position to degree rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize mouse position to range [-0.5, 0.5]
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="global-parallax-card-context"
      style={{ perspective: "1200px" }}
    >
        <motion.div
            className="global-parallax-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
        >
            <div className="global-parallax-inner">
                <div className="global-parallax-icon-box">
                    {feature.icon && React.cloneElement(feature.icon, { size: 38 })}
                </div>
                <h3 className="global-parallax-title">{feature.title}</h3>
                <p className="global-parallax-desc">{feature.description}</p>
            </div>
        </motion.div>
    </motion.div>
  );
};

export default ParallaxFeatureCard;
