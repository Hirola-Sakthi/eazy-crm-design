import React from "react";
import { motion } from "framer-motion";
import "./CenteredDashboardHero.css";

/**
 * CenteredDashboardHero
 * A high-impact hero section with centered content, a large dashboard mockup,
 * and an infinite scrolling logo marquee.
 * 
 * Props:
 *  - badge           {string}  - Small label above title
 *  - titlePrefix     {string}  - Text before highlighted part
 *  - titleHighlight  {string}  - Text with signature highlight effect
 *  - titleSuffix     {string}  - Text after highlighted part
 *  - description     {string}  - Centered subtext under title
 *  - primaryBtn      {string}  - Label for primary button
 *  - secondaryBtn    {string}  - Label for secondary button
 *  - mockupImage     {string}  - URL for the dashboard screenshot
 *  - logoLabel       {string}  - "Trusted by..." small heading
 *  - logos           {Array}   - [{ name, src }] for the marquee
 *  - variant         {string}  - 'soft-gradient' or 'premium-blue'
 */
export default function CenteredDashboardHero({
  badge = "EAZY CRM ECOSYSTEM",
  titlePrefix = "Intelligent automation",
  titleHighlight = "made easier",
  titleSuffix = "for everyone.",
  description = "The Eazy CRM provides a powerful, unified platform to manage your sales, inventory, and team productivity with built-in AI intelligence.",
  primaryBtn = "Get started for free",
  secondaryBtn = "Contact sales",
  mockupImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  logoLabel = "Helping to grow the next generation of companies",
  logos = [],
  variant = "soft-gradient"
}) {
  const defaultLogos = [
    { name: "Mailchimp", src: "https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg" },
    { name: "Microsoft", src: "https://cdn.worldvectorlogo.com/logos/microsoft-5.svg" },
    { name: "Uber", src: "https://cdn.worldvectorlogo.com/logos/uber-15.svg" },
    { name: "Google", src: "https://cdn.worldvectorlogo.com/logos/google-2015.svg" },
    { name: "Apple", src: "https://cdn.worldvectorlogo.com/logos/apple-11.svg" },
    { name: "Amazon", src: "https://cdn.worldvectorlogo.com/logos/amazon-icon.svg" },
    { name: "Meta", src: "https://cdn.worldvectorlogo.com/logos/meta-7.svg" },
    { name: "Slack", src: "https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" },
  ];

  const displayLogos = logos.length > 0 ? logos : defaultLogos;
  const duplicatedLogos = [...displayLogos, ...displayLogos, ...displayLogos]; // Triple for smoother marquee

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } 
    }
  };

  return (
    <section className={`cdh-hero cdh-${variant}`}>
      {/* Dynamic Background */}
      <div className="cdh-bg-accent" />
      
      <div className="cdh-container">
        {/* Header Section */}
        <div className="cdh-header">
          {badge && (
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="cdh-badge"
            >
              {badge}
            </motion.span>
          )}

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="cdh-title"
          >
            {titlePrefix}{" "}
            <span className="cdh-highlight">{titleHighlight}</span>{" "}
            {titleSuffix}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="cdh-description"
          >
            {description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="cdh-actions"
          >
            <button className="cdh-btn-primary">{primaryBtn}</button>
            <button className="cdh-btn-secondary">{secondaryBtn}</button>
          </motion.div>
        </div>

        {/* Product Mockup Section */}
        <motion.div 
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ y: -10, transition: { duration: 0.4 } }}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="cdh-mockup"
        >
          <div className="cdh-mockup-frame">
            <img src={mockupImage} alt="App Dashboard" className="cdh-mockup-img" />
            <div className="cdh-mockup-glare" />
          </div>
        </motion.div>

        {/* Brand Logos Section */}
        <div className="cdh-logos">
          {logoLabel && <span className="cdh-logo-label">{logoLabel}</span>}
          
          <div className="cdh-marquee">
            <div className="cdh-marquee-track">
              {duplicatedLogos.map((logo, index) => (
                <div key={index} className="cdh-logo-item">
                  <img 
                    src={logo.src} 
                    alt={logo.name} 
                    className="cdh-logo-img" 
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "block";
                    }}
                  />
                  <span className="cdh-logo-fallback" style={{ display: "none", fontWeight: "700", color: "#64748b" }}>
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
