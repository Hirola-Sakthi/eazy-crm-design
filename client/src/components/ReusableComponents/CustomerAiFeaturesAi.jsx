 import React, { useState } from "react";
import {
  TrendingDown,
  BookOpen,
  Bell,
  MessageSquare,
  Mic2,
  BrainCircuit,
} from "lucide-react";

// ─── Single panel ─────────────────────────────────────────────────
function FeaturePanel({ feature }) {
  return (
    <div className="zuno-customer-ai-features__panel" key={feature.id}>
      <div className="zuno-customer-ai-features__panel-image-wrap">
        <img
          src={feature.image}
          alt={feature.imageAlt ?? feature.title}
          className="zuno-customer-ai-features__panel-image"
        />
      </div>
      <h3 className="zuno-customer-ai-features__panel-title">
        {feature.title}
      </h3>
      <p className="zuno-customer-ai-features__panel-body">
        {feature.content}
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────
const CustomerAIFeaturesAi = ({
  features     = defaultFeatures,
  defaultActive,
}) => {
  const [activeId, setActiveId] = useState(
    defaultActive ?? features[0]?.id
  );

  const activeFeature = features.find((f) => f.id === activeId);

  return (
    <section className="zuno-customer-ai-features">
      <div className="zuno-customer-ai-features__slides">

        {/* ── Left nav ── */}
        <nav className="zuno-customer-ai-features__nav">
          {features.map((feature) => {
            const isActive = feature.id === activeId;
            return (
              <button
                key={feature.id}
                className={`zuno-customer-ai-features__nav-item${
                  isActive
                    ? " zuno-customer-ai-features__nav-item--active"
                    : ""
                }`}
                onClick={() => setActiveId(feature.id)}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="zuno-customer-ai-features__nav-icon">
                  {feature.icon}
                </span>
                <span className="zuno-customer-ai-features__nav-label">
                  {feature.title}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ── Right panel ── */}
        {activeFeature && <FeaturePanel feature={activeFeature} />}

      </div>
    </section>
  );
};

export default CustomerAIFeaturesAi;

 