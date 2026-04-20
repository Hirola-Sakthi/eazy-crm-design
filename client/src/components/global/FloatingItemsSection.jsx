import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { InteractiveHoverButton } from "./InteractiveHoverButton";
import { ArrowRight } from "lucide-react";
import "./FloatingItemsSection.css";

/**
 * FloatingItemsSection — Fully reusable floating feature grid
 * 
 * Props:
 *   badgeText      {string}    — Highlighted accent box text (e.g. "Capture")
 *   title          {string}    — Main headline components (e.g. "Leads From Every Source")
 *   description    {string}    | {React.Node} — Supporting text or paragraph
 *   buttonText     {string}    — CTA button text
 *   buttonIcon     {Component} — Lucide icon for the CTA button
 *   onButtonClick  {function}  — CTA click handler
 *   leftItems      {Array}     — Items for the left floating area [{ icon, text, color, positionClass }]
 *   rightItems     {Array}     — Items for the right floating area [{ icon, text, color, positionClass }]
 */

const FloatingItem = ({ icon: Icon, text, color = "#1d4ed8", positionClass, index, side }) => {
  // Start from the "inside" (center text area) and move to the "outside" (mapped position)
  const xStart = side === "left" ? 150 : -150;
  // Map standard `pos-` prefix classes to the new `global-pos-` namespace
  const mappedPositionClass = positionClass && positionClass.startsWith("pos-") ? `global-${positionClass}` : positionClass;

  return (
    <motion.div
      initial={{ opacity: 0, x: xStart, scale: 0.6 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{
        duration: 0.9,
        delay: index * 0.12,
        ease: [0.34, 1.56, 0.64, 1] // Bouncy professional entrance
      }}
      className={cn("global-floating-feature-item", mappedPositionClass)}
    >
      {/* Nested floating animation for silky smooth idle motion */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 5 + Math.random() * 2, // Varied timing for natural feel
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}
      >
        <div className="global-floating-icon-wrapper" style={{ borderBottom: `3px solid ${color}` }}>
          {typeof Icon === "function" || typeof Icon === "object" ? (
            <Icon size={28} color={color} />
          ) : (
            <img src={Icon} alt={text} style={{ width: "28px", height: "28px", objectFit: "contain" }} />
          )}
        </div>
        <p>{text}</p>
      </motion.div>
    </motion.div>
  );
};

export default function FloatingItemsSection({
  badgeText = "Core",
  title = "Unlock Every Business Opportunity",
  description,
  buttonText = "Start Exploring",
  buttonIcon: ButtonIcon = ArrowRight,
  onButtonClick = () => { },
  leftItems = [],
  rightItems = [],
  className,
}) {
  return (
    <section className={cn("global-floating-feature-section", className)}>
      <div className="global-floating-feature-container">

        {/* Left Side Floating Items */}
        <div className="global-floating-feature-left">
          {leftItems.map((item, idx) => (
            <FloatingItem key={`left-${idx}`} index={idx} side="left" {...item} />
          ))}
        </div>

        {/* Center Content */}
        <div className="global-floating-feature-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h2>
              {badgeText && <span className="global-badge-highlight">{badgeText}</span>}
              {" "}{title}
            </h2>

            <p>{description}</p>

            <div className="flex justify-center">
              <InteractiveHoverButton
                Icon={ButtonIcon}
                onClick={onButtonClick}
                className="mx-auto"
              >
                {buttonText}
              </InteractiveHoverButton>
            </div>
          </motion.div>
        </div>

        {/* Right Side Floating Items */}
        <div className="global-floating-feature-right">
          {rightItems.map((item, idx) => (
            <FloatingItem key={`right-${idx}`} index={idx} side="right" {...item} />
          ))}
        </div>

      </div>
    </section>
  );
}
