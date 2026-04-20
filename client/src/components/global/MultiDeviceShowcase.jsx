import React from "react";
import { motion } from "framer-motion";
import "./MultiDeviceShowcase.css";

/**
 * MultiDeviceShowcase
 * A high-end hero component featuring a desktop mockup with two staggered
 * mobile mockups in the foreground.
 *
 * Props:
 *  - badge           {string}  - Small label above title
 *  - titlePrefix     {string}  - Text before highlighted part
 *  - titleHighlight  {string}  - Text with signature highlight effect
 *  - titleSuffix     {string}  - Text after highlighted part
 *  - description     {string}  - Subtext under title
 *  - primaryBtn      {string}  - Label for primary button
 *  - secondaryBtn    {string}  - Label for secondary button
 *  - desktopImage    {string}  - URL for the desktop mockup
 *  - phone1Image     {string}  - URL for the first mobile mockup (Left)
 *  - phone2Image     {string}  - URL for the second mobile mockup (Right)
 *  - variant         {string}  - 'soft-gradient' or 'premium-blue'
 */
export default function MultiDeviceShowcase({
  badge = "EAZY CRM ECOSYSTEM",
  titlePrefix = "Manage your business,",
  titleHighlight = "scale without limits",
  titleSuffix = "seamlessly.",
  description = "The Eazy CRM provides a high-performance ecosystem that keeps your sales, inventory, and communications perfectly in sync across every device your team uses.",
  primaryBtn = "Start Free Trial",
  secondaryBtn = "Book a Demo",
  desktopImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  phone1Image = "https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=1000&auto=format&fit=crop",
  phone2Image = "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1000&auto=format&fit=crop",
  variant = "soft-gradient",
  onPrimaryClick,
  onSecondaryClick,
}) {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const desktopVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 },
    },
  };

  const phone1Variants = {
    hidden: { opacity: 0, x: -60, y: 60, rotate: -15 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: -4,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.8 },
    },
  };

  const phone2Variants = {
    hidden: { opacity: 0, x: 60, y: -60, rotate: 15 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 4,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1 },
    },
  };

  return (
    <section className={`mds-section mds-${variant}`}>
      <motion.div
        className="mds-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Header */}
        <div className="mds-header">
          {badge && (
            <motion.span className="mds-badge" variants={itemVariants}>
              {badge}
            </motion.span>
          )}

          <motion.h1 className="mds-title" variants={itemVariants}>
            {titlePrefix}{" "}
            <span className="mds-highlight">{titleHighlight}</span>{" "}
            {titleSuffix}
          </motion.h1>

          <motion.p className="mds-description" variants={itemVariants}>
            {description}
          </motion.p>

          <motion.div className="mds-actions" variants={itemVariants}>
            <motion.button
              className="mds-btn-primary"
              whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onPrimaryClick}
            >
              {primaryBtn}
            </motion.button>
            <motion.button
              className="mds-btn-secondary"
              whileHover={{ scale: 1.05, background: "rgba(15,23,42,0.05)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onSecondaryClick}
            >
              {secondaryBtn}
            </motion.button>
          </motion.div>
        </div>

        {/* Showcase Area */}
        <div className="mds-showcase">
          {/* Desktop Frame */}
          <motion.div
            className="mds-desktop-frame"
            variants={desktopVariants}
            whileHover={{ y: -10, transition: { duration: 0.4 } }}
          >
            <img
              src={desktopImage}
              alt="Desktop Mockup"
              className="mds-desktop-content"
            />
          </motion.div>

          {/* Phone Frame 1 (Left) */}
          <motion.div
            className="mds-phone-frame mds-phone-1"
            variants={phone1Variants}
            whileHover={{ 
              scale: 1.05, 
              rotate: -2, 
              y: -20,
              zIndex: 15,
              transition: { duration: 0.4 } 
            }}
          >
            <img
              src={phone1Image}
              alt="Mobile Mockup Left"
              className="mds-phone-content"
            />
          </motion.div>

          {/* Phone Frame 2 (Right) */}
          <motion.div
            className="mds-phone-frame mds-phone-2"
            variants={phone2Variants}
            whileHover={{ 
              scale: 1.05, 
              rotate: 2, 
              y: -20,
              zIndex: 15,
              transition: { duration: 0.4 } 
            }}
          >
            <img
              src={phone2Image}
              alt="Mobile Mockup Right"
              className="mds-phone-content"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
