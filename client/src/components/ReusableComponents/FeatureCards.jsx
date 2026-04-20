import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const CARD_COLORS = [
  { bg: "linear-gradient(135deg, rgb(19, 56, 190), rgb(42, 42, 114))", light: "rgba(19, 56, 190, 0.08)" },
  { bg: "linear-gradient(135deg, rgb(42, 42, 114), rgb(19, 56, 190))", light: "rgba(42, 42, 114, 0.08)" },
  { bg: "linear-gradient(135deg, rgb(30, 70, 210), rgb(19, 56, 190))", light: "rgba(30, 70, 210, 0.08)" },
  { bg: "linear-gradient(135deg, rgb(15, 40, 150), rgb(42, 42, 114))", light: "rgba(15, 40, 150, 0.08)" },
  { bg: "linear-gradient(135deg, rgb(25, 60, 200), rgb(20, 20, 80))", light: "rgba(25, 60, 200, 0.08)" },
  { bg: "linear-gradient(135deg, rgb(19, 56, 190), rgb(10, 10, 60))", light: "rgba(10, 10, 60, 0.08)" },
];

function FeatureCard({ icon: Icon, title, desc, index }) {
  const [hovered, setHovered] = useState(false);
  const color = CARD_COLORS[index % CARD_COLORS.length];
  
  // Staggered directions: 0->left, 1->bottom, 2->right
  const xOffset = index % 3 === 0 ? -20 : index % 3 === 2 ? 20 : 0;
  const yOffset = 25;

  // Helper to render icon regardless of type (Lucide component, string path, or element)
  const renderIcon = () => {
    if (!Icon) return null;
    
    // If it's a string (image path)
    if (typeof Icon === 'string' && (Icon.includes('/') || Icon.includes('.'))) {
       return <img src={Icon} alt={title} style={{ width: "24px", height: "24px", objectFit: "contain" }} />;
    }
    
    // If it's a component (Lucide Icon)
    if (typeof Icon === 'function' || (typeof Icon === 'object' && Icon.$$typeof)) {
       return <Icon size={24} color={hovered ? "#fff" : "rgb(19, 56, 190)"} style={{ transition: "all 0.3s" }} />;
    }

    // Fallback for emoji or pre-rendered element
    return Icon;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: xOffset, y: yOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, margin: "0px 0px -50px 0px" }} // Trigger every time it hits the 50px view line
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.08, 
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "16px",
        padding: "28px 24px",
        background: hovered ? color.bg : "#fff",
        border: hovered ? "1px solid transparent" : `1px solid rgba(0,0,0,0.08)`,
        boxShadow: hovered
          ? "0 20px 60px rgba(19, 56, 190, 0.25)"
          : "0 2px 16px rgba(0,0,0,0.05)",
        cursor: "default",
        transition: "background 0.3s, border 0.3s, box-shadow 0.3s, color 0.3s",
        overflow: "hidden",
      }}
    >
      {/* Glowing background blob on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0.15 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "absolute",
              top: "-30%",
              right: "-20%",
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              background: "#fff",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
        )}
      </AnimatePresence>

      {/* Icon bubble */}
      <motion.div
        animate={{ scale: hovered ? 1.1 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "relative",
          zIndex: 1,
          width: "48px",
          height: "48px",
          borderRadius: "12px",
          background: hovered ? "rgba(255,255,255,0.2)" : color.light,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "16px",
          transition: "all 0.3s",
        }}
      >
        {renderIcon()}
      </motion.div>

      {/* Title */}
      <h3
        style={{
          position: "relative",
          zIndex: 1,
          fontSize: "16px",
          fontWeight: "700",
          marginBottom: "8px",
          color: hovered ? "#fff" : "#111827",
          transition: "color 0.3s",
          lineHeight: "1.3",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        style={{
          position: "relative",
          zIndex: 1,
          fontSize: "14px",
          lineHeight: "1.6",
          color: hovered ? "rgba(255,255,255,0.85)" : "#6b7280",
          margin: 0,
          transition: "color 0.3s",
        }}
      >
        {desc}
      </p>

      {/* Bottom accent line */}
      <motion.div
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "3px",
          background: "rgba(255,255,255,0.5)",
          borderRadius: "0 0 0 16px",
        }}
      />
    </motion.div>
  );
}

/**
 * FeatureCards — Animated feature grid component
 *
 * Props:
 *   title       {string}    — Section heading
 *   subtitle    {string}    — Section subheading
 *   badge       {string}    — Small pill badge above title
 *   features    {Array}     — Array of { icon, title, desc } where icon can be Lucide Icon, emoji, or path
 *   columns     {number}    — Grid columns (default: 3)
 */
export default function FeatureCards({
  highlightedTitle = "Everything",
  title = "You Need",
  subtitle = "Powerful features built for modern teams.",
  badge,
  features = [],
  columns = 3,
  bgColor = "#fff",
}) {
  const titleLines = title.split(/\n|\\n/);
  const subtitleLines = subtitle?.split(/\n|\\n/);

  return (
    <div
      className="section panel"
      style={{ background: bgColor, borderTop: "1px solid rgba(0,0,0,0.07)" }}
    >
      <div className="section-outer panel" style={{ padding: "50px 0px" }}>
        <div className="container">
          {/* Header */}
          <motion.div
            className="vstack items-center text-center mb-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            {badge && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 14px",
                  borderRadius: "9999px",
                  background: "rgba(19, 56, 190, 0.08)",
                  border: "1px solid rgba(19, 56, 190, 0.2)",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, rgb(19, 56, 190), rgb(42, 42, 114))",
                    display: "inline-block",
                  }}
                />
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "rgb(19, 56, 190)",
                  }}
                >
                  {badge}
                </span>
              </div>
            )}
            <h2 className="lead-management-one-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {highlightedTitle}
              </span>{" "}
              {titleLines.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i !== titleLines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h2>
            {subtitle && (
              <p
                style={{
                  fontSize: "16px",
                  color: "#64748b",
                  maxWidth: "680px",
                  margin: "0 auto",
                  lineHeight: 1.6,
                }}
              >
                {subtitleLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i !== subtitleLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            )}
          </motion.div>

          {/* Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap: "20px",
            }}
            className="fc-grid"
          >
            {features.map((feat, i) => (
              <FeatureCard key={i} index={i} {...feat} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .fc-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 640px) {
          .fc-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
