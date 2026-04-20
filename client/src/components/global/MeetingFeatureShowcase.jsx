import React from "react";
import { motion } from "framer-motion";
import "./MeetingFeatureShowcase.css";

/**
 * DoubleCheck Icon (Animated)
 * A localized, animated SVG for a high-end drawing effect.
 */
const AnimatedDoubleCheck = ({ size = 18 }) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  return (
    <div className="mf-icon-box">
      <motion.svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.path d="M7 13l3 3 7-7" variants={pathVariants} />
        <motion.path d="M2 13l3 3 7-7" transform="translate(4,0)" variants={pathVariants} transition={{ delay: 0.2 }} />
      </motion.svg>
    </div>
  );
};

/**
 * MeetingFeatureShowcase
 * A premium split-layout featuring an exact-match design mockup.
 * 
 * Props:
 *  - badge          {string}  - Small label above title
 *  - title          {string}  - Main bold heading
 *  - description    {string}  - Supporting paragraph
 *  - features       {Array}   - List of { title, desc } with double-check icons
 *  - variant        {string}  - 'premium-blue' or 'white'
 *  - reverse        {boolean} - Alternate layout direction
 *  - image          {string}  - The mockup image URL
 */
export default function MeetingFeatureShowcase({
  badge = "COLLABORATION HUB",
  title = "Engage with people wherever they work",
  description = "Connect with your teammates no matter where you're working! This tool brings everyone in your organization together, making it easy to collaborate. You'll feel that in-office vibe no matter where you are.",
  features = [
    { title: "Group Channels", desc: "Discuss by project, department, or topic" },
    { title: "Direct Messages", desc: "Fast, focused 1:1 conversations" },
    { title: "Smart Search", desc: "Instantly find past messages, and files" }
  ],
  variant = "premium-blue",
  reverse = false,
  image = "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop"
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.1 } 
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } 
    }
  };

  return (
    <section className={`mf-showcase mf-${variant} ${reverse ? 'mf-reverse' : ''}`}>
      {/* Decorative Background Elements */}
      <div className="mf-blob mf-blob-1" />
      <div className="mf-blob mf-blob-2" />

      <div className="mf-container">
        <motion.div 
          className="mf-layout"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* ── Image Column (Fixed Proportions) ─────────────────────────── */}
          <motion.div className="mf-col-img" variants={fadeUp}>
            <div className="mf-img-wrap">
              <motion.img 
                src={image} 
                alt="Feature Showcase" 
                className="mf-main-img"
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                whileHover={{ scale: 1.03 }}
              />
            </div>
          </motion.div>

          {/* ── Content Column ────────────────────────────────────────────── */}
          <motion.div className="mf-col-content" variants={fadeUp}>
            {badge && <span className="mf-badge">{badge}</span>}
            <h2 className="mf-title">{title}</h2>
            <p className="mf-description">{description}</p>

            <div className="mf-features">
              {features.map((feat, i) => (
                <motion.div 
                  key={i} 
                  className="mf-feature-item" 
                  variants={fadeUp}
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mf-feat-icon">
                    <AnimatedDoubleCheck size={20} />
                  </div>
                  <div className="mf-feat-body">
                    <p className="mf-feat-content">
                      <span className="mf-f-title">{feat.title}</span> — <span className="mf-f-desc">{feat.desc}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
