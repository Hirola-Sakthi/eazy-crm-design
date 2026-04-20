import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './LensFeatureGrid.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const LensFeatureGrid = ({ 
  features = [], 
  columns = 3,
  title = "Interactive Lens Grid",
  titleHighlight = "Lens Grid",
  subtitle = "Move your cursor to magnify and reveal hidden feature technicals."
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Global mouse position stored as motion values for buttery smooth spring tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 200, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 25 });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
  };

  const parts = title.split(titleHighlight);

  return (
    <div className="global-lens-container" id="lensgrid">
      <div className="global-lens-header">
        <h2 className="global-lens-title">
          {parts.length > 1 ? (
             <>
               {parts[0]}
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
               {parts.slice(1).join(titleHighlight)}
             </>
          ) : title}
        </h2>
        <p className="global-lens-subtitle">{subtitle}</p>
      </div>
      
      <div 
        ref={containerRef}
        className="global-lens-grid"
        style={{ gridTemplateColumns: !isMobile ? `repeat(${columns}, 1fr)` : '1fr' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {features.map((feature, idx) => (
          <LensCard
            key={idx}
            feature={feature}
            index={idx}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            mouseX={springX}
            mouseY={springY}
            containerRef={containerRef}
            isMobile={isMobile}
          />
        ))}
      </div>
    </div>
  );
};

const LensCard = ({ feature, index, hoveredIndex, setHoveredIndex, mouseX, mouseY, containerRef, isMobile }) => {
  const cardRef = useRef(null);
  const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
  
  // UseEffect to bridge Framer Motion values to local state for CSS positioning
  useEffect(() => {
    const updateLens = () => {
      if (!cardRef.current || hoveredIndex !== index || isMobile) return;
      const rect = cardRef.current.getBoundingClientRect();
      const containerRect = containerRef.current?.getBoundingClientRect();
      if (containerRect) {
        // Calculate position relative to this card's top-left
        const relativeX = mouseX.get() - (rect.left - containerRect.left);
        const relativeY = mouseY.get() - (rect.top - containerRect.top);
        setLensPosition({ x: relativeX, y: relativeY });
      }
    };
    
    const unsubscribeX = mouseX.on("change", updateLens);
    const unsubscribeY = mouseY.on("change", updateLens);
    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [mouseX, mouseY, hoveredIndex, index, containerRef, isMobile]);
  
  const isHovered = hoveredIndex === index;
  
  return (
    <motion.div
      ref={cardRef}
      className={cn("global-lens-card", isHovered && "lens-active")}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="global-lens-card-content">
        <div className="lens-icon-main">
          <IconPlaceholder name={feature.iconName} size={48} className="global-icon-blue" />
        </div>
        <h3>{feature.title}</h3>
        <p className="global-lens-summary">{feature.description}</p>
        
        <AnimatePresence>
          {isHovered && !isMobile && (
            <motion.div
              className="global-lens-magnifier"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              style={{
                left: lensPosition.x - 80,
                top: lensPosition.y - 80,
                pointerEvents: "none"
              }}
            >
              <div className="global-lens-glass">
                <div className="global-lens-detail">
                  <div className="global-lens-detail-icon">
                    <IconPlaceholder name={feature.iconName} size={28} />
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.detailDescription || feature.description}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Visual flair: Secondary tint on hover */}
      <div className="global-lens-card-bg" />
    </motion.div>
  );
};

export default LensFeatureGrid;
