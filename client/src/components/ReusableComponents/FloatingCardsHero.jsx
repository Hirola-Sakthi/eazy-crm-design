import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import * as LucideIcons from 'lucide-react';
import "../ReusableComponentsCss/FloatingCardsHero.css";
import { InteractiveHoverButton } from "./InteractiveHoverButton";


// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, ...props }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component {...props} />;
};

// Default content bridging SmartDecision legacy and new modern global capabilities
const defaultFeatures = [
  { iconName: "BarChart3", title: "Data Analytics", desc: "Real-time AI Insights", color: "#2563eb", pos: "tl" },
  { iconName: "ShieldCheck", title: "Bank-Grade Security", desc: "256-bit Encryption", color: "#16a34a", pos: "ml" },
  { iconName: "Globe", title: "Global Sync", desc: "Multi-region scaling", color: "#8b5cf6", pos: "bl" },
  { iconName: "Zap", title: "Instant Decisions", desc: "< 50ms Latency API", color: "#f59e0b", pos: "tr" },
  { iconName: "ArrowRight", title: "Automated Workflows", desc: "Zero manual data entry", color: "#ec4899", pos: "mr" },
  { iconName: "BoomBox", title: "Smart Alerts", desc: "Proactive notifications", color: "#0ea5e9", pos: "br" }
];

const FloatingCard = ({ title, desc, color, pos, index, isMobile, ...item }) => {
  // Determine burst-out direction based on corner position
  const getInitialOffset = () => {
    switch(pos) {
      case 'tl': return { x: 120, y: 120 };
      case 'ml': return { x: 120, y: 0 };
      case 'bl': return { x: 120, y: -120 };
      case 'tr': return { x: -120, y: 120 };
      case 'mr': return { x: -120, y: 0 };
      case 'br': return { x: -120, y: -120 };
      default: return { x: 0, y: 50 }; // Fallback
    }
  };

  const initialOffset = getInitialOffset();

  return (
    <motion.div
      className={cn("global-fc-card-anchor", `global-fc-pos-${pos}`)}
      initial={isMobile ? { opacity: 0, y: 30, scale: 0.9 } : { opacity: 0, x: initialOffset.x, y: initialOffset.y, scale: 0.4 }}
      whileInView={isMobile ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ 
        duration: 1.1, 
        delay: index * 0.15, 
        ease: [0.34, 1.56, 0.64, 1] // signature bouncy explosion
      }}
    >
      <motion.div
        className="global-fc-feature-card"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random() * 2
        }}
      >
        <div 
          className="global-fc-global-card-icon"
          style={{ background: `${color}15` }}
        >
          <IconPlaceholder name={item.iconName} size={22} color={color} />
        </div>
        <div className="global-fc-card-content">
          <h4 className="global-fc-global-card-title">{title}</h4>
          <p className="global-fc-global-card-desc">{desc}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function FloatingCardsHero({
  badgeText = "Trusted by 10,000+ Companies",
  titleHighlight = "Make",
  titleSecondary = "Smarter\nDecisions Faster",
  description = "Empower your business with data-driven insights,\nsecure systems, and scalable solutions designed for growth.",
  buttonText = "Get Started For Free",
  buttonIconName = "ArrowRight",
  bottomText = "No credit card required",
  bottomIconName = "BoomBox",
  features = defaultFeatures
}) {
  const [isMobile, setIsMobile] = useState(false);

  // Check window size for mobile fallback grid behavior
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="global-fc-hero-section">
      
      {/* Absolute Orbital Floating Cards Layer (Turns to grid on mobile) */}
      <div className="global-fc-hero-floating-elements">
        {features.map((item, idx) => (
          <FloatingCard key={idx} index={idx} isMobile={isMobile} {...item} />
        ))}
      </div>

      {/* Center Layout Stack */}
      <motion.div 
        className="global-fc-hero-content"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="global-fc-global-hero-badge">
          {badgeText}
        </div>

        <h1 className="global-fc-global-hero-title">
          <span className="global-fc-hero-global-title-highlight">{titleHighlight}</span>
          <br />
          {titleSecondary.split(/\n|\\n/).map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i !== titleSecondary.split(/\n|\\n/).length - 1 && <br />}
            </React.Fragment>
          ))}
        </h1>

        <p className="global-fc-hero-desc">
          {description.split(/\n|\\n/).map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i !== description.split(/\n|\\n/).length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        <InteractiveHoverButton Icon={LucideIcons[buttonIconName] || LucideIcons.ArrowRight}>
          {buttonText}
        </InteractiveHoverButton>

        {bottomText && (
          <div className="global-fc-hero-bottom-text">
            <IconPlaceholder name={bottomIconName} size={16} className="text-primary" />
            <span>{bottomText}</span>
          </div>
        )}
      </motion.div>

    </section>
  );
}
