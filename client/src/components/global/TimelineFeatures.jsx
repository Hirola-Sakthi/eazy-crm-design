import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './TimelineFeatures.css';
import React, { useRef, useEffect } from 'react';
import { useInView, motion, useScroll, useSpring, useTransform, useMotionValue, animate } from 'framer-motion';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const TimelineFeatures = ({
  events = [],
  primaryColor = "rgb(19, 56, 190)",
  accentColor = "rgb(42, 42, 114)",
  lineThickness = "3px",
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
    <div className={cn("global-timeline-container container", className)}>
      <div className="global-timeline-wrapper" ref={wrapperRef}>

        {/* THE UNITARY GLOBAL LINE SYSTEM */}
        <div
          className="global-timeline-global-line-axis"
          style={{
            width: lineThickness,
            left: `calc(${badgeSize} / 2 - ${parseFloat(lineThickness) / 2}px)`
          }}
        >
          {/* Static Base Line */}
          <motion.div
            className="global-timeline-global-line-base"
            initial={{ height: 0 }}
            animate={{ height: lastBadgePos }}
            transition={{ duration: 1.2, ease: "circOut" }}
          />

          {/* Active Flowing Line (Liquid Coordination Engine) */}
          <motion.div
            className="global-timeline-global-line-active"
            style={{ 
              height: activeLineHeight,
              background: `linear-gradient(180deg, ${primaryColor} 0%, ${accentColor} 100%)` 
            }}
          >
            {/* THE GLOWING MOUTH (TIP) */}
            <motion.div
              className="global-timeline-line-glow-head"
              animate={{
                boxShadow: [
                  `0 0 10px ${primaryColor}66`,
                  `0 0 25px ${primaryColor}cc`,
                  `0 0 10px ${primaryColor}66`
                ],
                opacity: isHovering || lastBadgePos > 0 ? 1 : 0
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ background: primaryColor }}
            />
          </motion.div>
        </div>

        {events.map((event, idx) => (
          <TimelineItem
            key={idx}
            event={event}
            index={idx}
            isLast={idx === events.length - 1}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            badgeRef={badgeRefs.current[idx]}
            primaryColor={primaryColor}
            badgeSize={badgeSize}
          />
        ))}
      </div>
    </div>
  );
};

const TimelineItem = ({ event, index, isLast, hoveredIndex, setHoveredIndex, badgeRef, primaryColor, badgeSize }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isActive = hoveredIndex !== null && index <= hoveredIndex;
  const isDirectHover = hoveredIndex === index;

  return (
    <div ref={ref} className="global-timeline-item">
      <div className="global-timeline-axis" style={{ width: badgeSize }}>
        <motion.div
          ref={badgeRef}
          className={cn("global-timeline-badge", isActive && "active", isDirectHover && "global-direct-hover")}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={isInView ? {
            scale: isDirectHover ? 1.25 : 1,
            opacity: 1,
            backgroundColor: isActive ? primaryColor : "#ffffff",
            color: isActive ? "#fff" : primaryColor,
            borderColor: isActive ? primaryColor : "rgba(19, 56, 190, 0.15)",
            boxShadow: isDirectHover ? `0 0 20px ${primaryColor}4d` : "0 2px 8px rgba(0,0,0,0.05)"
          } : {}}
          style={{ width: badgeSize, height: badgeSize }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {event.year || (index + 1)}
        </motion.div>
      </div>

      <motion.div
        className={cn("global-timeline-card", isDirectHover && "global-hovered")}
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
        initial={{ opacity: 0, x: 40, scale: 0.95 }}
        animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
        variants={{
          hover: { x: 14, scale: 1.02 }
        }}
        whileHover="hover"
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 18,
          delay: index * 0.1
        }}
      >
        <div
          className="global-timeline-icon-wrap"
          style={isDirectHover ? { background: primaryColor, color: "#fff" } : {}}
        >
          <IconPlaceholder name={event.iconName} size={24} />
        </div>
        <div className="timeline-content">
          <h3 className="global-timeline-title">{event.title}</h3>
          <p className="global-timeline-desc">{event.description}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default TimelineFeatures;
