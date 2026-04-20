import React from 'react';
import { motion } from 'framer-motion';
import "../ReusableComponentsCss/SplitFeatureShowcase.css";


/**
 * SplitFeatureShowcase
 * Accepts a single section header and an array of feature rows.
 * Automatically alternates image/content direction per row.
 *
 * Props:
 *  - titleHighlight {string}  — highlighted (pill-styled) word in the title
 *  - title          {string}  — plain text after the highlight
 *  - description    {string}  — subtitle below the title
 *  - features       {Array}   — list of feature rows, each with:
 *      imgSrc, imgComponent, tag, title, description, extendedDesc,
 *      capabilities ([{ number, title, detail }]),
 *      buttonText, onButtonClick,
 *      dividerTopLine, dividerBottomLine
 *  - animateOnce    {boolean} — default false (re-animate on every scroll)
 */
export default function SplitFeatureShowcase({
  titleHighlight,
  title,
  description,
  features = [],
  animateOnce = false,
}) {
  return (
    <section className="global-sfs-section">
      <div className="global-sfs-container">

        {/* ── Section Header ── */}
        {(titleHighlight || title || description) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: animateOnce, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="global-sfs-header"
          >
            {(titleHighlight || title) && (
              <h2 className="global-sfs-header-title">
                {titleHighlight && (
                  <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                    {titleHighlight}
                  </span>
                )}{' '}
                {title}
              </h2>
            )}
            {description && (
              <p className="global-sfs-header-desc">{description}</p>
            )}
          </motion.div>
        )}

        {/* ── Feature Rows ── */}
        <div className="global-sfs-list">
          {features.map((item, index) => {
            const isReverse = index % 2 !== 0;
            const dividerTopLine = index !== 0;
            const dividerBottomLine = index !== features.length - 1;

            // Row-level variants — children stagger from here
            const rowVariants = {
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0 } }
            };
            const imgVariants = {
              hidden: { opacity: 0, x: isReverse ? 60 : -60 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }
            };
            const fadeUp = {
              hidden: { opacity: 0, y: 22 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
            };
            const scaleIn = {
              hidden: { opacity: 0, scale: 0.95 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
            };

            const imageCol = (
              <motion.div
                variants={imgVariants}
                className="global-sfs-col global-sfs-col-img"
              >
                <div className="global-sfs-img-wrap">
                  {item.imgComponent
                    ? item.imgComponent
                    : <img src={item.imgSrc} alt={item.title || 'Feature'} className="global-sfs-img" />}
                </div>
              </motion.div>
            );

            const contentCol = (
              <div className="global-sfs-col global-sfs-col-content">
                {item.tag && (
                  <motion.span variants={fadeUp} className="global-sfs-tag">
                    {item.tag}
                  </motion.span>
                )}

                {item.title && (
                  <motion.h3 variants={fadeUp} className="global-sfs-row-title">
                    {item.title}
                  </motion.h3>
                )}

                {item.description && (
                  <motion.p variants={fadeUp} className="global-sfs-row-desc">
                    {item.description}
                  </motion.p>
                )}

                {item.extendedDesc && (
                  <motion.p variants={fadeUp} className="global-sfs-row-desc">
                    {item.extendedDesc}
                  </motion.p>
                )}

                {item.capabilities && item.capabilities.length > 0 && (
                  <div className="global-sfs-capabilities">
                    <motion.p variants={scaleIn} className="global-sfs-cap-heading">
                      Key Capabilities
                    </motion.p>
                    <div className="global-sfs-cap-list">
                      {item.capabilities.map((cap, i) => (
                        <motion.div
                          key={cap.number || i}
                          variants={fadeUp}
                          className="global-sfs-cap-item"
                        >
                          <span className="global-sfs-cap-number">{cap.number}</span>
                          <div className="global-sfs-cap-body">
                            <p className="global-sfs-cap-title">{cap.title}</p>
                            <p className="global-sfs-cap-detail">{cap.detail}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {item.buttonText && (
                  <motion.button
                    variants={fadeUp}
                    whileHover={{ scale: 1.04, boxShadow: '0 16px 32px rgba(19,56,190,0.3)' }}
                    whileTap={{ scale: 0.97 }}
                    className="global-sfs-btn"
                    onClick={item.onButtonClick}
                  >
                    {item.buttonText} <span className="global-sfs-btn-arrow">→</span>
                  </motion.button>
                )}
              </div>
            );

            return (
              <motion.div
                key={index}
                variants={rowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: animateOnce, amount: 0.15 }}
                className={`global-sfs-row ${isReverse ? 'global-sfs-row--reverse' : ''}`}
              >
                {imageCol}
                <div className="global-sfs-divider">
                  <div className="global-sfs-div-line" style={{ opacity: dividerTopLine ? 1 : 0 }} />
                  <div className="global-sfs-div-gem" />
                  <div className="global-sfs-div-line" style={{ opacity: dividerBottomLine ? 1 : 0 }} />
                </div>
                {contentCol}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
