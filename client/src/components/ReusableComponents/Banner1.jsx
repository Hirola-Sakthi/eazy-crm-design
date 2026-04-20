 import React from "react";
import "../ReusableComponentsCss/Banner1.css";

const FeatureCard = ({ icon, title, description }) => (
  <div className="zuno-banner__feature-card">
    <span className="material-symbols-outlined zuno-banner__feature-icon">
      {icon}
    </span>
    <h4 className="zuno-banner__feature-title">{title}</h4>
    <p className="zuno-banner__feature-desc">{description}</p>
  </div>
);

const StatusBadge = ({ icon, label, value }) => (
  <div className="zuno-banner__badge">
    <div className="zuno-banner__badge-icon">
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <div>
      <div className="zuno-banner__badge-label">{label}</div>
      <div className="zuno-banner__badge-value">{value}</div>
    </div>
  </div>
);

const GlassCard = ({ trustText }) => (
  <div className="zuno-banner__glass-card">
    <div className="zuno-banner__glass-dots">
      <div className="zuno-banner__dot zuno-banner__dot--full" />
      <div className="zuno-banner__dot zuno-banner__dot--mid" />
      <div className="zuno-banner__dot zuno-banner__dot--low" />
      <span className="zuno-banner__glass-label">{trustText}</span>
    </div>
  </div>
);

const Banner1 = ({
  eyebrow = "",
  headingPlain,
  headingAccent = "",
  subtext = "",
  features = [],
  image,
  badge = null,
  trustText = "",
}) => {
  return (
    <section className="zuno-banner">
      <div className="zuno-banner__container">

        {/* ── Left: Text Content ── */}
        <div className="zuno-banner__text">

          {eyebrow && (
            <div className="zuno-banner__eyebrow">{eyebrow}</div>
          )}

          <h1 className="zuno-banner__heading">
            {headingPlain}{" "}
            {headingAccent && (
              <span className="zuno-banner__heading--accent">
                {headingAccent}
              </span>
            )}
          </h1>

          {subtext && (
            <p className="zuno-banner__subtext">{subtext}</p>
          )}

          {features?.length > 0 && (
            <div className="zuno-banner__features">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          )}

        </div>

        {/* ── Right: Visual Side ── */}
        <div className="zuno-banner__visual">
          <div className="zuno-banner__image-wrapper">

            <img
              src={image.src}
              alt={image.alt}
              className="zuno-banner__image"
            />

            {badge && (
              <StatusBadge
                icon={badge.icon}
                label={badge.label}
                value={badge.value}
              />
            )}

            {trustText && <GlassCard trustText={trustText} />}

          </div>
          <div className="zuno-banner__bg-decoration" />
        </div>

      </div>
    </section>
  );
};

export default Banner1;