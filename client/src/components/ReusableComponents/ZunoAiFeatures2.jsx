import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ZunoAiFeature2 = ({
  titleHighlight = "",
  titleRest = "",
  description = "",
  tabs = [],
  reverse = false, // 👈 column swap prop
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const data = tabs[activeTab] ?? {};

  if (!tabs.length) return null;

  return (
    <section className="zuno-ai-feature2">
      {/* ── Header ───────────────────────── */}
      <div className="zuno-ai-feature2__header">
        <h2 className="zuno-ai-feature2__title">
          <span className="zuno-ai-feature2__title-highlight">
            {titleHighlight}
          </span>{" "}
          {titleRest}
        </h2>
        <p className="zuno-ai-feature2__desc">{description}</p>
      </div>

      {/* ── Tabs ─────────────────────────── */}
      <div className="zuno-ai-feature2__tabs-wrapper">
        <div className="zuno-ai-feature2__tabs">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              className={`zuno-ai-feature2__tab${
                activeTab === idx ? " zuno-ai-feature2__tab--active" : ""
              }`}
              onClick={() => setActiveTab(idx)}
            >
              {activeTab === idx && (
                <motion.div
                  layoutId="zunoAiFeature2ActiveTab"
                  className="zuno-ai-feature2__tab-active-bg"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                />
              )}
              <span className="zuno-ai-feature2__tab-text">
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ──────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className={`zuno-ai-feature2__content ${
            reverse ? "zuno-ai-feature2__content--reverse" : ""
          }`}
        >
          {/* Image */}
          <div className="zuno-ai-feature2__image">
            <img src={data.image} alt={data.title} />
          </div>

          {/* Details */}
          <div className="zuno-ai-feature2__details">
            <h2 className="zuno-features-privacy-title1">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 rounded-1">
                {data.title}
              </span>{" "}
              {data.subtitle}
            </h2>

            <p className="zuno-ai-feature2__details-desc">
              {data.desc}
            </p>

            <div className="zuno-ai-feature2__features">
              {(data.features ?? []).map((item, i) => (
                <div
                  className="zuno-ai-feature2__feature-card"
                  key={i}
                >
                  <h4 className="zuno-ai-feature2__feature-title">
                    {item.title}
                  </h4>
                  <p className="zuno-ai-feature2__feature-desc">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default ZunoAiFeature2;