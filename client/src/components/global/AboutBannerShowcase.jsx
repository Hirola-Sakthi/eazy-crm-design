import React from "react";
import { motion } from "framer-motion";
import { NumberTicker } from "@/components/global/NumberTicker";
import "./AboutBannerShowcase.css";

/**
 * AboutBannerShowcase
 * A high-fidelity split-layout banner with a centered hero-style header.
 * 
 * Props:
 *  - badge           {string}  - Small label above title (centered)
 *  - titlePrefix     {string}  - Plain text before highlight
 *  - titleHighlight  {string}  - Highlighted, tilted text
 *  - titleSuffix     {string}  - Plain text after highlight
 *  - descriptions    {Array}   - List of paragraphs
 *  - mission         {Object}  - { title, text }
 *  - vision          {Object}  - { title, text }
 *  - stats           {Array}   - List of { value, suffix, label }
 *  - variant         {string}  - 'premium-blue' or 'white'
 *  - reverse         {boolean} - Swaps content and image on desktop
 *  - image           {string}  - The mockup image URL
 */
export default function AboutBannerShowcase({
  badge = null,
  titlePrefix = "Built for the way",
  titleHighlight = "modern teams",
  titleSuffix = "work",
  descriptions = [
    "We believe that great work doesn't need to happen in the same room — it needs the right tools, mindset, and connection.",
    "That's why we created Orrax— a powerful, all-in-one collaboration platform designed to help remote and hybrid teams communicate clearly, manage tasks effortlessly & stay aligned across time zones."
  ],
  mission = {
    title: "Our mission",
    text: "We give teams the clarity, structure, and connection they need to do their best work, wherever they are in the world."
  },
  vision = {
    title: "Our vision",
    text: "We envision a future where distance doesn't limit teamwork, and distributed teams can build amazing things together — effortlessly."
  },
  stats = [
    { value: 15, suffix: "+", label: "Experience" },
    { value: 24, suffix: "k+", label: "Satisfied users" },
    { value: 8, suffix: "+", label: "Awards won", decimalPlaces: 0 }
  ],
  variant = "premium-blue",
  reverse = false,
  image = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  // Directional Slide Animations based on Reverse prop
  const contentSlideVariants = {
    hidden: { opacity: 0, x: reverse ? 60 : -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  const imageSlideVariants = {
    hidden: { opacity: 0, x: reverse ? -60 : 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <section className={`ab-showcase ab-${variant} ${reverse ? 'ab-reverse' : ''}`}>
      {/* Decorative Background Elements */}
      <div className="ab-blob ab-blob-1" />
      <div className="ab-blob ab-blob-2" />

      <div className="ab-container">
        {/* ── Centered Header ───────────────────────────────────────────── */}
        <motion.div
          className="ab-header"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {badge && <motion.span className="ab-badge" variants={fadeUp}>{badge}</motion.span>}
          <motion.h1 className="ab-title" variants={fadeUp}>
            {titlePrefix}{" "}
            <span className="ab-highlight">{titleHighlight}</span>{" "}
            {titleSuffix}
          </motion.h1>
        </motion.div>

        <div className="ab-layout">
          {/* ── Content Column ────────────────────────────────────────────── */}
          <motion.div
            className="ab-col-content"
            variants={contentSlideVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="ab-intro">
              {descriptions.map((desc, i) => (
                <p key={i} className="ab-intro-p">
                  {desc}
                </p>
              ))}
            </div>

            <div className="ab-goals">
              <div className="ab-goal-item">
                <h3 className="ab-goal-title">{mission.title}</h3>
                <p className="ab-goal-text">{mission.text}</p>
              </div>
              <div className="ab-goal-item">
                <h3 className="ab-goal-title">{vision.title}</h3>
                <p className="ab-goal-text">{vision.text}</p>
              </div>
            </div>

            <div className="ab-stats">
              {stats.map((stat, i) => (
                <div key={i} className="ab-stat-item">
                  <div className="ab-stat-value">
                    <NumberTicker
                      value={stat.value}
                      decimalPlaces={stat.decimalPlaces || 0}
                      className="ab-ticker"
                    />
                    <span className="ab-stat-suffix">{stat.suffix}</span>
                  </div>
                  <span className="ab-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Image Column ────────────────────────────────────────────── */}
          <motion.div
            className="ab-col-img"
            variants={imageSlideVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="ab-img-wrap">
              <img src={image} alt="Our Team" className="ab-main-img" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
