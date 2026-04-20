 import React from "react";

// ─── Layout resolver ──────────────────────────────────────────────
const resolveLayout = (layout, index) => {
  const imgLeft =
      layout === "all-left"     ? true
    : layout === "all-right"    ? false
    : layout === "image-only"   ? true
    : layout === "content-only" ? false
    : index % 2 === 0;                    // "alternate" default

  const showImg     = layout !== "content-only";
  const showContent = layout !== "image-only";

  return { imgLeft, showImg, showContent };
};

// ─── Single agent section ─────────────────────────────────────────
function AgentSection({ agent, index, layout }) {
  const { imgLeft, showImg, showContent } = resolveLayout(layout, index);

  return (
    <section className="zuno-features-privacy-section">
      <div className="zuno-features-privacy-container">
        <div
          className="zuno-features-privacy-row"
          style={{ flexDirection: imgLeft ? "row-reverse" : "row" }}
        >

          {/* ── TEXT COLUMN ── */}
          {showContent && (
            <div className="zuno-features-privacy-first-column">

              {/* Badge — optional */}
              {agent.badge?.show !== false && agent.badge?.text && (
                <div className="d-flex align-items-center zuno-features-privacy-minititle">
                  <span className="zuno-features-privacy-small-title">
                    {agent.badge.text}
                  </span>
                </div>
              )}

              <h2 className="zuno-features-privacy-title">
                <span
                  className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5"
                  style={agent.accentColor ? { background: agent.accentColor } : {}}
                >
                  {agent.titleHighlight}
                </span>{" "}
                <br />
                {agent.heading}
              </h2>

              <p className="zuno-features-privacy-subtitle">
                {agent.description}
              </p>

              {/* Buttons — hidden if both are null */}
              {(agent.primaryBtn || agent.outlineBtn) && (
                <div className="zuno-features-privacy-buttons">
                  {agent.primaryBtn && (
                    <button
                      className="zuno-features-privacy-btn-primary"
                      onClick={agent.primaryBtn?.onClick}
                    >
                      {agent.primaryBtn?.label ?? agent.primaryBtn}{" "}
                      <i className="icon icon-narrow unicon-arrow-right fw-bold" />
                    </button>
                  )}
                  {agent.outlineBtn && (
                    <button
                      className="zuno-features-privacy-btn-outline"
                      onClick={agent.outlineBtn?.onClick}
                    >
                      {agent.outlineBtn?.label ?? agent.outlineBtn}{" "}
                      <i className="icon icon-narrow unicon-arrow-right fw-bold" />
                    </button>
                  )}
                </div>
              )}

            </div>
          )}

          {/* ── IMAGE COLUMN ── */}
          {showImg && (
            <div
              className={`zuno-features-privacy-second-column${
                agent.dotGrid !== false
                  ? " zuno-features-privacy-dot-grid"
                  : ""
              }`}
            >
              <img
                src={agent.image?.src ?? agent.image}
                alt={agent.image?.alt ?? agent.imageAlt}
                className="zuno-features-privacy-image"
              />
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

// ─── Page wrapper ─────────────────────────────────────────────────
export default function ZunoFeaturesPrivacy({
  agents   = defaultAgents,
  layout   = "alternate",
}) {
  return (
    <>
      {agents.map((agent, index) => (
        <AgentSection
          key={agent.id}
          agent={agent}
          index={index}
          layout={layout}
        />
      ))}
    </>
  );
}

 