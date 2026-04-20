import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './FeatureOrbit3D.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const FeatureOrbit3D = ({ 
  features = [], 
  radius = 220,
  title = "3D Feature Orbit",
  titleHighlight = "Feature Orbit",
  subtitle = "Click any icon to explore our modular architecture in depth.",
  autoRotate = true
}) => {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  
  // High-performance spring-weighted rotation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-250, 250], [15, -15]), { stiffness: 100, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-250, 250], [-15, 15]), { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile || selectedFeature) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSelect = (feature) => {
    if (selectedFeature?.id === feature.id) {
      setSelectedFeature(null);
    } else {
      setSelectedFeature(feature);
      // Center the view when a feature is selected
      mouseX.set(0);
      mouseY.set(0);
    }
  };

  const parts = title.split(titleHighlight);

  return (
    <div className="global-orbit-container" id="orbit3d">
      <div className="global-orbit-header">
        <h2 className="global-orbit-title">
          {parts.length > 1 ? (
             <>
               {parts[0]}
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
               {parts.slice(1).join(titleHighlight)}
             </>
          ) : title}
        </h2>
        <p className="global-orbit-subtitle">{subtitle}</p>
      </div>
      
      <div 
        ref={containerRef}
        className={cn("global-orbit-scene", selectedFeature && "global-showing-details")}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="global-orbit-wrapper"
          style={{ 
            rotateX, 
            rotateY,
            transformStyle: "preserve-3d" 
          }}
          animate={autoRotate && !selectedFeature ? { rotateY: [0, 360] } : {}}
          transition={autoRotate && !selectedFeature ? { duration: 40, repeat: Infinity, ease: "linear" } : { type: "spring" }}
        >
          {features.map((feature, idx) => {
            const angle = (idx / features.length) * Math.PI * 2;
            const x = Math.cos(angle) * (isMobile ? radius * 0.7 : radius);
            const z = Math.sin(angle) * (isMobile ? radius * 0.7 : radius);
            
            const isSelected = selectedFeature?.id === feature.id;

            return (
              <motion.div
                key={feature.id || idx}
                className={cn("global-orbit-item", isSelected && "global-selected")}
                style={{
                  x, 
                  z,
                  transformStyle: "preserve-3d",
                  position: "absolute"
                }}
                whileHover={{ scale: 1.15, z: z + 40 }}
                onClick={() => handleSelect(feature)}
              >
                <div className="global-orbit-icon-glass">
                  <IconPlaceholder 
                    name={feature.iconName} 
                    size={isMobile ? 24 : 32} 
                    className="orbit-icon" 
                  />
                  {/* Glowing core */}
                  <div className="global-orbit-glow" />
                </div>
                
                {/* Connection Line to center (Visual flair) */}
                {!isMobile && <div className="orbit-line" style={{ width: Math.abs(x) }} />}
              </motion.div>
            );
          })}
          
          {/* Central Hub */}
          <div className="global-orbit-center-hub">
            <div className="global-hub-core" />
            <div className="global-hub-ring" />
            <div className="global-hub-ring-outer" />
          </div>
        </motion.div>
        
        <AnimatePresence>
          {selectedFeature && (
            <motion.div
              className="global-orbit-detail-card"
              initial={{ opacity: 0, scale: 0.8, y: 50, x: "-50%" }}
              animate={{ opacity: 1, scale: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, scale: 0.8, y: 20, x: "-50%" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <button 
                className="global-orbit-close-btn" 
                onClick={() => setSelectedFeature(null)}
              >
                <LucideIcons.X size={16} />
              </button>
              
              <div className="global-orbit-detail-icon">
                <IconPlaceholder name={selectedFeature.iconName} size={48} />
              </div>
              <h3>{selectedFeature.title}</h3>
              <p>{selectedFeature.description}</p>
              
              {selectedFeature.tags && (
                <div className="global-orbit-tags">
                  {selectedFeature.tags.map(tag => (
                    <span key={tag} className="global-orbit-tag">{tag}</span>
                  ))}
                </div>
              )}
              
              <button className="global-orbit-explore-btn">
                Dive Deeper <LucideIcons.ArrowRight size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FeatureOrbit3D;
