 import React from "react";

 
export default function ZunoIntigrationsBanner({
  titleHighlight = "",
  titleRest = "",
  description = "",
  primaryBtnText = "",
  secondaryBtnText = "",
  dashboardImage = "",
  dashboardAlt = "Dashboard",
  leftStripImage = "",
  rightStripImage = "",
}) {
  if (!titleHighlight && !titleRest) return null;

  return (
    <section className="zuno-integration-banner-section">
      <div className="zuno-integration-banner-content">
        <div className="zuno-integration-banner-content-container">
          <h2 className="zuno-integration-banner-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              Meet {titleHighlight}
            </span>{" "}
            <br />
            {titleRest}
          </h2>

          {description && (
            <p className="zuno-integration-banner-desc">{description}</p>
          )}

          <div className="zuno-integration-banner-button-wrap">
            {primaryBtnText && (
              <button className="zuno-integration-banner-btn-primary">
                {primaryBtnText}{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
            )}
            {secondaryBtnText && (
              <button className="zuno-integration-banner-btn-secondary">
                {secondaryBtnText}
              </button>
            )}
          </div>
        </div>

        <div className="zuno-integration-banner-dashboard">
          {/* Left animated strip */}
          <div className="zuno-integration-banner-animation left">
            <div
              className="zuno-integration-banner-scroll-img zuno-integration-banner-left-img"
              style={leftStripImage ? { backgroundImage: `url(${leftStripImage})` } : undefined}
            />
          </div>

          {/* Right animated strip */}
          <div className="zuno-integration-banner-animation right">
            <div
              className="zuno-integration-banner-scroll-img zuno-integration-banner-right-img"
              style={rightStripImage ? { backgroundImage: `url(${rightStripImage})` } : undefined}
            />
          </div>

          {/* Centre dashboard image */}
          {dashboardImage && (
            <div className="zuno-integration-banner-dashboard-image">
              <img src={dashboardImage} alt={dashboardAlt} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}