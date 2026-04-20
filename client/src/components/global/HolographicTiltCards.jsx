import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './HolographicTiltCards.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const HolographicTiltCards = ({ 
  features = [],
  title = "Holographic Tilt Cards",
  titleHighlight = "Tilt Cards",
  subtitle = "Experience the physical depth of our modules with advanced 3D tilt and refractive light interactions."
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const parts = title.split(titleHighlight);

  return (
    <div className="global-holographic-container" id="holographic">
      <div className="global-holographic-header">
        <h2 className="global-holographic-title">
          {parts.length > 1 ? (
             <>
               {parts[0]}
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
               {parts.slice(1).join(titleHighlight)}
             </>
          ) : title}
        </h2>
        <p className="global-holographic-subtitle">{subtitle}</p>
      </div>
      
      <div className="global-holographic-grid">
        {features.map((feature, idx) => (
          <TiltCard key={idx} feature={feature} isMobile={isMobile} />
        ))}
      </div>
    </div>
  );
};

const TiltCard = ({ feature, isMobile }) => {
  const cardRef = useRef(null);

  // High-performance spring values for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [isMobile ? 8 : 15, isMobile ? -8 : -15]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [isMobile ? -8 : -15, isMobile ? 8 : 15]), { stiffness: 200, damping: 25 });

  // Lighting & Sheen calculations
  const glowX = useSpring(useTransform(x, [-100, 100], [0, 100]), { stiffness: 200, damping: 25 });
  const glowY = useSpring(useTransform(y, [-100, 100], [0, 100]), { stiffness: 200, damping: 25 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Normalizing coordinates from -100 to 100
    const xPct = (mouseX / width - 0.5) * 200;
    const yPct = (mouseY / height - 0.5) * 200;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="global-holographic-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200
      }}
      whileHover={{ y: -8 }}
    >
      {/* Primary Light Source: Glossy Shine */}
      <motion.div 
        className="global-card-shine"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(19, 56, 190, 0.12) 0%, transparent 80%)`
          )
        }}
      />
      
      {/* Secondary Light Source: Holographic Refraction Layer */}
      <motion.div 
        className="global-card-holographic-sheen"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) => `conic-gradient(from ${gx + gy}deg at ${gx}% ${gy}%, rgba(19, 56, 190, 0.05), rgba(42, 42, 114, 0.08), rgba(19, 56, 190, 0.05))`
          ),
          opacity: useTransform([x, y], ([vx, vy]) => Math.abs(vx) > 10 || Math.abs(vy) > 10 ? 0.8 : 0.2)
        }}
      />

      <div className="global-holographic-content" style={{ transform: "translateZ(40px)" }}>
        <div className="global-holographic-icon-box">
          <IconPlaceholder name={feature.iconName} size={48} className="global-icon-blue" />
        </div>
        
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        
        <div className="global-holographic-tags">
          {feature.tags?.map(tag => (
            <span key={tag} className="global-holographic-tag">{tag}</span>
          ))}
        </div>
        
        {/* Visual Decoration: Floating corner markers */}
        <div className="global-card-corner global-tl" />
        <div className="global-card-corner global-tr" />
        <div className="global-card-corner global-bl" />
        <div className="global-card-corner global-br" />
      </div>
    </motion.div>
  );
};

export default HolographicTiltCards;
