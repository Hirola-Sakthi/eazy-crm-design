import React, { useRef, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { motion, useInView, useScroll, useSpring, useTransform, useMotionValue, animate } from 'framer-motion';
import { cn } from '@/lib/utils';
import './TimelineWithImages.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const TimelineWithImages = ({ 
  events = [],
  primaryColor = "rgb(19, 56, 190)",
  accentColor = "rgb(42, 42, 114)",
  lineThickness = "4px",
  badgeSize = "44px",
  className = ""
}) => {
  const [hoveredIndex, setHoveredIndex] = React.useState(null);
  const [badgePositions, setBadgePositions] = React.useState([]);
  const wrapperRef = useRef(null);
  const badgeRefs = useRef([]);

  // Scroll Progress Tracking
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start center", "end center"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Unified Coordination Engine: The Liquid Line Height
  const activeLineHeight = useMotionValue(0);

  // Correctly initialize or update the array of refs
  if (badgeRefs.current.length !== events.length) {
    badgeRefs.current = Array(events.length).fill().map((_, i) => badgeRefs.current[i] || React.createRef());
  }

  // Calculate positions for the global line to snap to
  const updateBadgePositions = () => {
    if (wrapperRef.current) {
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const positions = badgeRefs.current.map(ref => {
        if (ref.current) {
          const badgeRect = ref.current.getBoundingClientRect();
          return (badgeRect.top - wrapperRect.top) + (badgeRect.height / 2);
        }
        return 0;
      });
      setBadgePositions(positions);
    }
  };

  useEffect(() => {
    const timer = setTimeout(updateBadgePositions, 100);
    window.addEventListener('resize', updateBadgePositions);
    return () => {
      window.removeEventListener('resize', updateBadgePositions);
      clearTimeout(timer);
    };
  }, [events]);

  const lastBadgePos = badgePositions.length > 0 ? badgePositions[badgePositions.length - 1] : 0;
  const isHovering = hoveredIndex !== null;

  // HANDOVER LOGIC: Mutual Exclusion with Spring Weight
  useEffect(() => {
    if (isHovering) {
      // 1. Hover Mode: "Snap" to marker with weighted spring
      animate(activeLineHeight, badgePositions[hoveredIndex], {
        type: "spring",
        stiffness: 120, // Premium Liquid Stiffness
        damping: 25
      });
    } else {
      // 2. Scroll Mode: Continuous listener to follow the scroll spring
      return smoothProgress.onChange(v => {
        if (!isHovering) {
          activeLineHeight.set(v * lastBadgePos);
        }
      });
    }
  }, [hoveredIndex, isHovering, lastBadgePos, badgePositions]);
  
  return (
    <div className={cn("global-timeline-img-container", className)}>
      <div className="global-timeline-img-wrapper" ref={wrapperRef}>
        
        {/* GLOBAL UNITARY LINE SYSTEM (Centered in middle column) */}
        <div 
          className="global-timeline-img-axis-line" 
          style={{ 
            width: lineThickness,
            /* Calculation for center alignment of the axis line */
            marginLeft: `calc(-1 * ${parseFloat(lineThickness)/2}px)`
          }}
        >
           {/* Static Base Line */}
           <motion.div 
              className="global-timeline-img-base-line" 
              initial={{ height: 0 }}
              animate={{ height: lastBadgePos }}
              transition={{ duration: 1.2, ease: "circOut" }}
           />
           
           {/* Active Flowing Line (Liquid Coordination Engine) */}
           <motion.div 
              className="global-timeline-img-active-line"
              style={{ 
                height: activeLineHeight,
                background: `linear-gradient(180deg, ${primaryColor} 0%, ${accentColor} 100%)` 
              }}
           >
              {/* THE GLOWING MOUTH (TIP) */}
              <motion.div 
                className="global-timeline-img-glow-head"
                animate={{ 
                  boxShadow: [
                    `0 0 10px ${primaryColor}66`,
                    `0 0 25px ${primaryColor}cc`,
                    `0 0 10px ${primaryColor}66`
                  ],
                  opacity: isHovering || (lastBadgePos > 0) ? 1 : 0
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ background: primaryColor }}
              />
           </motion.div>
        </div>

        {events.map((event, idx) => (
          <TimelineImageItem
            key={idx}
            event={event}
            index={idx}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            badgeRef={badgeRefs.current[idx]}
            primaryColor={primaryColor}
            badgeSize={badgeSize}
            activeLineHeight={activeLineHeight}
            totalItems={events.length}
            lastBadgePos={lastBadgePos}
          />
        ))}
      </div>
    </div>
  );
};

const TimelineImageItem = ({ 
  event, 
  index, 
  hoveredIndex, 
  setHoveredIndex, 
  badgeRef, 
  primaryColor, 
  badgeSize,
  activeLineHeight,
  totalItems,
  lastBadgePos
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10% 0px -10% 0px" });
  
  // Calculate if this item is 'active' based on the LIVE LINE POSITION
  const itemThreshold = totalItems > 1 ? index / (totalItems - 1) : 0;
  
  // Create a progress value (0 to 1) based on the actual height of the liquid line
  const liveProgress = useTransform(
    activeLineHeight,
    [0, lastBadgePos || 1],
    [0, 1]
  );

  const itemProgress = useTransform(
    liveProgress,
    [itemThreshold - 0.1, itemThreshold, itemThreshold + 0.1],
    [0, 1, 1]
  );

  const scrollGrayscale = useTransform(itemProgress, [0, 1], ["grayscale(100%)", "grayscale(0%)"]);
  const scrollOpacity = useTransform(itemProgress, [0, 1], [0.3, 1]);
  const scrollBgColor = useTransform(itemProgress, [0, 1], ["#ffffff", primaryColor]);
  const scrollTextColor = useTransform(itemProgress, [0, 1], [primaryColor, "#fff"]);
  const scrollBorderColor = useTransform(itemProgress, [0, 1], ["rgba(19, 56, 190, 0.15)", primaryColor]);

  const isHovering = hoveredIndex !== null;
  const isDirectHover = hoveredIndex === index;
  const isPastHover = isHovering && index <= hoveredIndex;
  
  // Visual state determined by Hover (Priority) or Scroll
  const activeScale = isDirectHover ? 1.05 : 0.95;
  const activeFilter = isDirectHover ? "grayscale(0%)" : "grayscale(80%)";

  return (
    <div ref={ref} className="global-timeline-img-item">
      
      {/* 1. LEFT COLUMN: IMAGE DISPLAY */}
      <div className="global-timeline-img-side-left">
        <motion.div 
          className={cn("global-timeline-img-frame", isDirectHover && "active")}
          initial={{ opacity: 0, x: -40, scale: 0.9 }}
          animate={isInView ? { 
            opacity: 1, 
            x: 0, 
            scale: isDirectHover ? 1.05 : 1
          } : { 
            opacity: 0, 
            x: -40, 
            scale: 0.9
          }}
          transition={{ 
            opacity: { duration: 0.8, ease: "easeOut" },
            x: { type: "spring", stiffness: 60, damping: 25 },
            scale: { type: "spring", stiffness: 60, damping: 25 },
            default: { duration: 0.6 }
          }}
        >
          <img src={event.image} alt={event.title} className="global-timeline-img-content" />
          {isDirectHover && <div className="global-timeline-img-overlay-glow" style={{ background: `radial-gradient(circle, ${primaryColor}33 0%, transparent 70%)` }} />}
        </motion.div>
      </div>

      {/* 2. CENTER COLUMN: THE AXIS */}
      <div className="global-timeline-img-axis-center">
        <motion.div
          ref={badgeRef}
          className={cn("global-timeline-img-badge", (isPastHover || (!isHovering)) && "active", isDirectHover && "global-direct-hover")}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={isInView ? {
            scale: isDirectHover ? 1.3 : 1,
            opacity: 1,
            boxShadow: isDirectHover ? `0 0 20px ${primaryColor}4d` : "0 2px 8px rgba(0,0,0,0.05)"
          } : {}}
          style={{ 
            width: badgeSize, 
            height: badgeSize,
            backgroundColor: isHovering ? (isPastHover ? primaryColor : "#ffffff") : scrollBgColor,
            color: isHovering ? (isPastHover ? "#fff" : primaryColor) : scrollTextColor,
            borderColor: isHovering ? (isPastHover ? primaryColor : "rgba(19, 56, 190, 0.15)") : scrollBorderColor
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {event.year || (index + 1)}
        </motion.div>
      </div>

      {/* 3. RIGHT COLUMN: CONTENT CARD */}
      <div className="global-timeline-img-side-right">
        <motion.div
          className={cn("global-timeline-img-card", isDirectHover && "global-hovered")}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { 
            opacity: 1, 
            x: isDirectHover ? 14 : 0,
            scale: isDirectHover ? 1.02 : 1
          } : { 
            opacity: 0, 
            x: 40,
            scale: 1
          } }
          transition={{
            opacity: { duration: 0.8, ease: "easeOut" },
            x: { type: "spring", stiffness: 60, damping: 25 },
            scale: { type: "spring", stiffness: 60, damping: 25 }
          }}
        >
          <div 
            className="global-timeline-img-icon-wrap"
            style={isDirectHover ? { background: primaryColor, color: "#fff" } : {}}
          >
            <IconPlaceholder name={event.iconName} size={24} />
          </div>
          <div className="timeline-img-content-text">
            <h3 className="global-timeline-img-title">{event.title}</h3>
            <p className="global-timeline-img-desc">{event.description}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TimelineWithImages;
