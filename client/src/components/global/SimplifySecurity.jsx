import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import "./SimplifySecurity.css";

export default function SimplifySecurity({
  titleHighlight,
  titleText,
  description,
  featuresData = [],
  animateOnce = false,
}) {
  return (
    <section className="global-simplify-security">
      <div className="global-simplify-security-container">
        {(titleHighlight || titleText || description) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: animateOnce, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="global-simplify-security-content"
          >
            {(titleHighlight || titleText) && (
              <h2 className="global-simplify-security-title">
                {titleHighlight && (
                  <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                    {titleHighlight}
                  </span>
                )}{" "}
                {titleText}
              </h2>
            )}
            {description && <p className="global-simplify-security-desc">{description}</p>}
          </motion.div>
        )}

        <div className="global-simplify-security-list">
          {featuresData.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div className="global-simplify-security-row" key={index}>
                {isEven && (
                  <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: animateOnce, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="global-simplify-security-row-image"
                  >
                    {item.imgComponent ? item.imgComponent : <img src={item.img} alt={item.title} />}
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: animateOnce, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="global-simplify-security-row-card"
                >
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <a href={item.linkUrl || "#"} className="global-simplify-security-link">
                    {item.linkText || "Learn more"} <ArrowRight size={18} />
                  </a>
                </motion.div>

                {!isEven && (
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: animateOnce, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="global-simplify-security-row-image"
                  >
                    {item.imgComponent ? item.imgComponent : <img src={item.img} alt={item.title} />}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
