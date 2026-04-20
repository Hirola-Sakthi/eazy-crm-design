import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './MagneticFeatureDock.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const MagneticFeatureDock = ({
  features = [],
  iconSize = 32,
  title = "Platform Ecosystem",
  titleHighlight = "Ecosystem",
  subtitle = "Experience the tactile responsiveness of our global middleware architecture.",
  className = ""
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const mouseX = useMotionValue(Infinity);

  // Detect mobile viewport to disable magnification physics
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseMove = (e) => {
    if (!isMobile) mouseX.set(e.pageX);
  };

  const handleMouseLeave = () => {
    if (!isMobile) mouseX.set(Infinity);
    setHoveredIndex(null);
  };

  // Logic to highlight the specific word in the title
  const parts = title.split(titleHighlight);

  return (
    <div className={cn("global-magnetic-dock-container", className)}>
      <div className="global-magnetic-dock-header">
        <h2 className="global-magnetic-dock-title">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
              {parts.slice(1).join(titleHighlight)}
            </>
          ) : title}
        </h2>
        <p className="global-magnetic-dock-subtitle">{subtitle}</p>
      </div>

      <motion.div
        ref={containerRef}
        className="global-magnetic-dock"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {features.map((feature, idx) => (
          <MagneticDockItem
            key={idx}
            feature={feature}
            index={idx}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            mouseX={mouseX}
            iconSize={iconSize}
            isMobile={isMobile}
          />
        ))}
      </motion.div>
    </div>
  );
};

const MagneticDockItem = ({ feature, index, hoveredIndex, setHoveredIndex, mouseX, iconSize, isMobile }) => {
  const ref = useRef(null);

  // High-Performance magnification logic
  // On Mobile, we return a static scale to prevent overlap
  const distance = useTransform(mouseX, (val) => {
    if (isMobile) return 0;
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-100, 0, 100], [64, 110, 64]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const isDirectHover = hoveredIndex === index;

  return (
    <div
      className="global-magnetic-dock-item"
      style={{ zIndex: isDirectHover ? 100 : 1 }}
      onMouseEnter={() => !isMobile && setHoveredIndex(index)}
      onMouseLeave={() => !isMobile && setHoveredIndex(null)}
      onClick={() => isMobile && setHoveredIndex(isDirectHover ? null : index)} // Tap to toggle on mobile
    >
      <AnimatePresence>
        {isDirectHover && (
          <motion.div
            className="global-magnetic-label"
            initial={{ opacity: 0, y: isMobile ? -5 : 15, scale: 0.9, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: isMobile ? -5 : 10, scale: 0.95, x: "-50%" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <span className="global-magnetic-label-title">{feature.title}</span>
            <p className="global-magnetic-label-desc">{feature.description}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        ref={ref}
        className="global-magnetic-icon-wrapper"
        style={{ width: isMobile ? 64 : width, height: isMobile ? 64 : width }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          className="global-magnetic-icon"
          animate={{
            scale: isDirectHover ? (isMobile ? 1.1 : 1.2) : 1,
            color: isDirectHover ? "rgb(19, 56, 190)" : "#64748b"
          }}
        >
          <IconPlaceholder name={feature.iconName} size={iconSize} />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MagneticFeatureDock;
