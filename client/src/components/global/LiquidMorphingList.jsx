import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './LiquidMorphingList.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const LiquidMorphingList = ({
  features = [],
  title = "Liquid Morphing List",
  titleHighlight = "Morphing List",
  subtitle = "Hover over automation triggers to see our intelligent 'Liquid Routing' engine adapt in real-time."
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // High-performance spring values for the liquid blob
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Slightly slower springs for that viscous "Liquid" feel
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const parts = title.split(titleHighlight);

  return (
    <div className="global-liquid-container" id="liquidlist">
      <div className="global-liquid-header">
        <h2 className="global-liquid-title">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
              {parts.slice(1).join(titleHighlight)}
            </>
          ) : title}
        </h2>
        <p className="global-liquid-subtitle">{subtitle}</p>
      </div>

      <div
        ref={containerRef}
        className="global-liquid-list-wrapper"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {/* Layer 1: THE GOOEY BACKGROUND (Filtered) */}
        <div className="global-liquid-goo-layer">
          <motion.div
            className="global-liquid-blob"
            style={{
              x: springX,
              y: springY,
              translateX: "-50%",
              translateY: "-50%",
              opacity: hoveredIndex !== null || isMobile ? 0.8 : 0.3,
              scale: hoveredIndex !== null ? 1.5 : 1
            }}
          />

          {/* Phantom backgrounds for the goo to meld with */}
          <div className="global-liquid-phantom-items">
            {features.map((_, idx) => (
              <div
                key={`goo-${idx}`}
                className={cn("global-liquid-item-phantom", hoveredIndex === idx && "active")}
              />
            ))}
          </div>
        </div>

        {/* Layer 2: THE SHARP CONTENT (Unfiltered) */}
        <div className="global-liquid-items-stack">
          {features.map((feature, idx) => (
            <LiquidItem
              key={idx}
              feature={feature}
              index={idx}
              isHovered={hoveredIndex === idx}
              onHover={setHoveredIndex}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>

      {/* Gooey Filter SVG (hidden) */}
      <svg className="global-gooey-filter-svg">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
              result="gooey"
            />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

const LiquidItem = ({ feature, index, isHovered, onHover, isMobile }) => {
  return (
    <motion.div
      className={cn("global-liquid-item", isHovered && "active")}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <div className="global-liquid-item-inner">
        <div className={cn("global-liquid-icon-box", isHovered && "active")}>
          <IconPlaceholder
            name={feature.iconName}
            size={34}
            className={cn(isHovered ? "global-text-white" : "text-[#1338be]")}
          />
        </div>

        <div className="global-liquid-content">
          <h3 className={cn("transition-colors duration-300", isHovered ? "text-primary-focus" : "global-text-slate-900")}>
            {feature.title}
          </h3>
          <p className={cn("transition-colors duration-300", isHovered ? "global-text-slate-700" : "global-text-slate-500")}>
            {feature.description}
          </p>

          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="global-liquid-tags"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                {feature.tags?.map(tag => (
                  <span key={tag} className="global-liquid-tag">{tag}</span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="global-liquid-arrow">
          <LucideIcons.ChevronRight
            size={24}
            className={cn("transition-transform duration-300", isHovered ? "translate-x-1" : "opacity-30")}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default LiquidMorphingList;
