import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { NumberTicker } from "@/components/global/NumberTicker";
import "./GlobalCta.css";

/**
 * GlobalCta — Highly reusable, premium animated CTA section.
 *
 * Props:
 *  - badge           {string}  — Small pill text above the title (optional)
 *  - badgeIcon       {string}  — Lucide icon name for the badge (optional)
 *  - title           {string}  — Main headline (required)
 *  - titleHighlight  {string}  — Word(s) in the title to highlight with pill style (optional)
 *  - highlightAfter  {boolean} — If true, highlight appears after title text (default: false = after)
 *  - description     {string}  — Supporting paragraph text (optional)
 *  - primaryText     {string}  — Primary button label (optional)
 *  - primaryTo       {string}  — react-router <Link to> path for primary btn (optional)
 *  - primaryHref     {string}  — External href for primary btn (optional, used if primaryTo not set)
 *  - primaryIcon     {string}  — Lucide icon name for primary btn (optional)
 *  - secondaryText   {string}  — Secondary button label (optional)
 *  - secondaryTo     {string}  — react-router path for secondary btn (optional)
 *  - secondaryHref   {string}  — External href for secondary btn (optional)
 *  - secondaryIcon   {string}  — Lucide icon name for secondary btn (optional)
 *  - variant         {string}  — Layout variant: "light" | "dark" | "gradient" | "glass" (default: "light")
 *  - align           {string}  — Text alignment: "center" | "left" (default: "center")
 *  - stats           {Array}   — Optional array of stat objects: [{ value, label }]
 *  - className       {string}  — Extra class names (optional)
 */
export default function GlobalCta({
  badge,
  badgeIcon,
  title = "Ready to Get Started?",
  titleHighlight,
  highlightAfter = false,
  description,
  primaryText,
  primaryTo,
  primaryHref = "#",
  primaryIcon,
  secondaryText,
  secondaryTo,
  secondaryHref = "#",
  secondaryIcon,
  variant = "light",
  align = "center",
  stats,
  className = "",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const PrimaryIcon = primaryIcon ? (LucideIcons[primaryIcon] || null) : null;
  const SecondaryIcon = secondaryIcon ? (LucideIcons[secondaryIcon] || null) : null;
  const BadgeIcon = badgeIcon ? (LucideIcons[badgeIcon] || null) : null;

  /**
   * Split a stat value string like "10,000+", "99.9%", "3×", "24/7" into:
   * { prefix: string, number: number|null, suffix: string }
   * If no pure numeric part is found, falls back to rendering plain text.
   */
  const parseStatValue = (raw) => {
    if (typeof raw !== "string") return { prefix: "", number: raw, suffix: "" };
    // Match: optional leading non-digit chars, then a number (int or float), then trailing chars
    const match = raw.match(/^([^0-9]*)([0-9][0-9,.]*)(.*)$/);
    if (!match) return { prefix: "", number: null, suffix: raw };
    const prefix = match[1];
    const numericStr = match[2].replace(/,/g, ""); // strip commas for parsing
    const suffix = match[3];
    const number = parseFloat(numericStr);
    const decimalPlaces = numericStr.includes(".") ? numericStr.split(".")[1].length : 0;
    return { prefix, number: isNaN(number) ? null : number, suffix, decimalPlaces };
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  // Render the title with optional highlighted word
  const renderTitle = () => {
    const highlightClasses = "gcta-highlight d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5";
    if (!titleHighlight) return title;
    if (highlightAfter) {
      return (
        <>
          {title}{" "}
          <span className={highlightClasses}>{titleHighlight}</span>
        </>
      );
    }
    return (
      <>
        <span className={highlightClasses}>{titleHighlight}</span>{" "}
        {title}
      </>
    );
  };

  // Primary button (Link or anchor)
  const renderPrimaryBtn = () => {
    const inner = (
      <>
        {PrimaryIcon && <PrimaryIcon size={18} strokeWidth={2.5} />}
        <span>{primaryText}</span>
      </>
    );
    if (primaryTo) {
      return (
        <Link to={primaryTo} className="gcta-btn gcta-btn-primary">
          {inner}
        </Link>
      );
    }
    return (
      <a href={primaryHref} className="gcta-btn gcta-btn-primary">
        {inner}
      </a>
    );
  };

  // Secondary button (Link or anchor)
  const renderSecondaryBtn = () => {
    const inner = (
      <>
        {SecondaryIcon && <SecondaryIcon size={18} strokeWidth={2.5} />}
        <span>{secondaryText}</span>
      </>
    );
    if (secondaryTo) {
      return (
        <Link to={secondaryTo} className="gcta-btn gcta-btn-secondary">
          {inner}
        </Link>
      );
    }
    return (
      <a href={secondaryHref} className="gcta-btn gcta-btn-secondary">
        {inner}
      </a>
    );
  };

  return (
    <section className={`gcta-section gcta-${variant} ${className}`}>
      {/* Decorative background blobs */}
      <div className="gcta-blob gcta-blob-1" aria-hidden="true" />
      <div className="gcta-blob gcta-blob-2" aria-hidden="true" />

      <div className="gcta-container">
        <motion.div
          ref={ref}
          className={`gcta-inner gcta-align-${align}`}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Badge */}
          {badge && (
            <motion.div className="gcta-badge-wrap" variants={itemVariants}>
              <span className="gcta-badge">
                {BadgeIcon && <BadgeIcon size={13} strokeWidth={2.5} />}
                {badge}
              </span>
            </motion.div>
          )}

          {/* Title */}
          <motion.h2 className="gcta-title" variants={itemVariants}>
            {renderTitle()}
          </motion.h2>

          {/* Description */}
          {description && (
            <motion.p className="gcta-desc" variants={itemVariants}>
              {description}
            </motion.p>
          )}

          {/* Stats row */}
          {stats && stats.length > 0 && (
            <motion.div className="gcta-stats" variants={itemVariants}>
              {stats.map((stat, i) => (
                <div key={i} className="gcta-stat-item">
                <span className="gcta-stat-value">
                    {(() => {
                      const { prefix, number, suffix, decimalPlaces = 0 } = parseStatValue(stat.value);
                      return number !== null ? (
                        <>
                          {prefix && <span>{prefix}</span>}
                          <NumberTicker value={number} decimalPlaces={decimalPlaces} />
                          {suffix && <span>{suffix}</span>}
                        </>
                      ) : (
                        stat.value
                      );
                    })()}
                  </span>
                  <span className="gcta-stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          )}

          {/* Buttons */}
          {(primaryText || secondaryText) && (
            <motion.div className="gcta-actions" variants={itemVariants}>
              {primaryText && (
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  {renderPrimaryBtn()}
                </motion.div>
              )}
              {secondaryText && (
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  {renderSecondaryBtn()}
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
