import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './ScrollRevealBlueprint.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const ScrollRevealBlueprint = ({ 
  features = [],
  title = "Feature Blueprint",
  titleHighlight = "Blueprint",
  subtitle = "Scroll down to witness every feature's architectural drawing in a high-fidelity drafting environment."
}) => {
  const containerRef = useRef(null);

  const parts = title.split(titleHighlight);

  return (
    <div ref={containerRef} className="global-blueprint-container" id="blueprint">
      <div className="global-blueprint-header">
        <h2 className="global-blueprint-title">
          {parts.length > 1 ? (
             <>
               {parts[0]}
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
               {parts.slice(1).join(titleHighlight)}
             </>
          ) : title}
        </h2>
        <p className="global-blueprint-subtitle">{subtitle}</p>
      </div>
      
      <div className="global-blueprint-features">
        {features.map((feature, idx) => (
          <BlueprintFeature
            key={idx}
            feature={feature}
            index={idx}
          />
        ))}
      </div>
      
      {/* Dynamic Background Grid Pattern */}
      <div className="global-blueprint-bg-grid" />
    </div>
  );
};

const BlueprintFeature = ({ feature, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-20%" });
  
  return (
    <motion.div
      ref={ref}
      className={cn("global-blueprint-feature", index % 2 === 0 ? "left" : "right")}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="global-blueprint-visual-wrapper">
        <div className="global-blueprint-svg-container">
          <svg className="global-blueprint-svg" viewBox="0 0 120 120">
            {/* Outer technical circle */}
            <motion.circle
              cx="60"
              cy="60"
              r="55"
              stroke="rgba(19, 56, 190, 0.15)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="4 4"
            />
            {/* Drawing path Animation */}
            <motion.circle
              cx="60"
              cy="60"
              r="45"
              stroke="rgb(19, 56, 190)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isInView ? 1 : 0 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
            />
            {/* Grid Crosslines */}
            <motion.line 
              x1="60" y1="5" x2="60" y2="115" 
              stroke="rgba(19, 56, 190, 0.1)" strokeWidth="1"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            />
            <motion.line 
              x1="5" y1="60" x2="115" y2="60" 
              stroke="rgba(19, 56, 190, 0.1)" strokeWidth="1"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            />
          </svg>
          
          <motion.div 
            className="global-blueprint-icon-box"
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0.8, rotate: -15 }}
            transition={{ type: "spring", stiffness: 300, delay: 0.5 }}
          >
            <IconPlaceholder name={feature.iconName} size={40} className="global-text-blue" />
          </motion.div>
        </div>
        
        {/* Dynamic measurement lines */}
        <div className="global-blueprint-ruler global-x" />
        <div className="global-blueprint-ruler global-y" />
      </div>
      
      <div className="global-blueprint-content">
        <motion.div
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span className="global-blueprint-index">0{index + 1}</span>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
          
          {feature.tags && (
            <div className="global-blueprint-tags">
              {feature.tags.map(tag => (
                <span key={tag} className="global-blueprint-tag">{tag}</span>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ScrollRevealBlueprint;
